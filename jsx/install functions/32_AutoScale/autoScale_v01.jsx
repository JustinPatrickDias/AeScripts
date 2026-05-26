{
    function fillAndVisuallyCenterLayer() {
        var proj = app.project;
        var comp = proj.activeItem;

        if (!(comp && comp instanceof CompItem)) {
            alert("Please select a composition.");
            return;
        }

        if (comp.selectedLayers.length !== 1) {
            alert("Please select a single layer.");
            return;
        }

        app.beginUndoGroup("Fill and Visually Center Layer");

        var layer = comp.selectedLayers[0];
        var source = layer.source;

        if (!(source && source.width && source.height)) {
            alert("Selected layer doesn't have valid dimensions.");
            return;
        }

        var compWidth = comp.width;
        var compHeight = comp.height;

        var layerWidth = source.widsth;
        var layerHeight = source.height;

        var anchor = layer.property("Anchor Point").value;

        // Calculate scale to FILL
        var scaleX = (compWidth / layerWidth) * 100;
        var scaleY = (compHeight / layerHeight) * 100;
        var finalScale = Math.max(scaleX, scaleY);
        layer.property("Scale").setValue([finalScale, finalScale]);

        // Calculate anchor offset in scaled space
        var offsetX = (anchor[0] - layerWidth / 2) * (finalScale / 100);
        var offsetY = (anchor[1] - layerHeight / 2) * (finalScale / 100);

        // Set position so the visual content is centered
        layer.property("Position").setValue([
            compWidth / 2 + offsetX,
            compHeight / 2 + offsetY
        ]);

        app.endUndoGroup();
    }

    fillAndVisuallyCenterLayer();
}
