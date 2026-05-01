{
    app.beginUndoGroup("Auto Scale to Comp");

    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) {
        alert("Please open a composition first.");
    } else {
        var sel = comp.selectedLayers;
        if (sel.length === 0) {
            alert("Please select at least one layer.");
        } else {
            for (var i = 0; i < sel.length; i++) {
                var layer = sel[i];

                var src = layer.source;
                if (!src) continue;

                var layerW = src.width;
                var layerH = src.height;
                if (!layerW || !layerH) continue;

                var compW = comp.width;
                var compH = comp.height;

                // Scale to fit inside the comp — whichever axis is the limiting one
                var scale = Math.min(compW / layerW, compH / layerH) * 100;

                layer.property("Scale").setValue([scale, scale]);
            }
        }
    }

    app.endUndoGroup();
}
