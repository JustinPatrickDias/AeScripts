{
    app.beginUndoGroup("Resize Comps to 1080x1080 and Center Unparented Layers");

    var selectedItems = app.project.selection;

    if (selectedItems.length === 0) {
        alert("Please select at least one composition in the Project panel.");
    } else {
        for (var i = 0; i < selectedItems.length; i++) {
            var comp = selectedItems[i];

            if (comp instanceof CompItem) {
                var oldWidth = comp.width;
                var oldHeight = comp.height;

                var newWidth = 1080;
                var newHeight = 1920;

                var deltaX = (newWidth - oldWidth) / 2;
                var deltaY = (newHeight - oldHeight) / 2;

                for (var j = 1; j <= comp.numLayers; j++) {
                    var layer = comp.layer(j);
                    var positionProp = layer.property("Position");

                    // Skip if:
                    // - no position property
                    // - position is keyframed
                    // - layer is parented
                    if (
                        positionProp !== null &&
                        !positionProp.isTimeVarying &&
                        layer.parent === null
                    ) {
                        var pos = positionProp.value;

                        if (layer.threeDLayer) {
                            positionProp.setValue([pos[0] + deltaX, pos[1] + deltaY, pos[2]]);
                        } else {
                            positionProp.setValue([pos[0] + deltaX, pos[1] + deltaY]);
                        }
                    }
                }

                comp.width = newWidth;
                comp.height = newHeight;
                comp.pixelAspect = 1.0; // Square pixels
            }
        }
    }

    app.endUndoGroup();
}
