(function () {
    app.beginUndoGroup("Delete [CRE8] Guide Layers");

    function processComp(comp) {
        if (!(comp instanceof CompItem)) return;

        for (var i = comp.numLayers; i >= 1; i--) {
            var layer = comp.layer(i);
            if (layer.guideLayer && layer.name.indexOf("[CRE8]") !== -1) {
                if (layer.locked) layer.locked = false;
                layer.remove();
            }
        }
    }

    // Iterate over all items in the project
    for (var i = 1; i <= app.project.numItems; i++) {
        var item = app.project.item(i);
        if (item instanceof CompItem) {
            processComp(item);
        }
    }

    app.endUndoGroup();
})();
