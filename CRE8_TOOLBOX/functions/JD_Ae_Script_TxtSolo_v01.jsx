// Solo all layers with "_txt_" in their name + any adjustment layers in selected comps
(function () {
    var selectedItems = app.project.selection;

    if (selectedItems.length === 0) {
        alert("Please select one or more compositions in the project panel.");
        return;
    }

    app.beginUndoGroup("Solo _txt_ Layers and Adjustment Layers");

    for (var i = 0; i < selectedItems.length; i++) {
        var comp = selectedItems[i];
        if (!(comp instanceof CompItem)) continue;

        var layers = comp.layers;
        for (var j = 1; j <= layers.length; j++) {
            var layer = layers[j];
            var nameMatches = layer.name.toLowerCase().indexOf("_txt_") !== -1;
            var isAdjustment = layer.adjustmentLayer === true;

            if (nameMatches || isAdjustment) {
                layer.enabled = true;
                layer.solo = true;
            } else {
                layer.solo = false;
            }
        }
    }

    app.endUndoGroup();
})();
