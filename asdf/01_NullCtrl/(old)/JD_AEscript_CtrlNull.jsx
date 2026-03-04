{
    function createCenteredNullForSelection() {
        var comp = app.project.activeItem;
        if (!(comp && comp instanceof CompItem)) {
            alert("Please select a composition.");
            return;
        }

        var selectedLayers = comp.selectedLayers;
        if (selectedLayers.length === 0) {
            alert("Please select some layers.");
            return;
        }

        app.beginUndoGroup("Create Null and Parent Selected Layers");

        var totalPosition = [0, 0, 0];
        var count = 0;
        var any3D = false;

        // Calculate the average position of all selected layers, excluding those parented to another selected layer
        for (var i = 0; i < selectedLayers.length; i++) {
            var layer = selectedLayers[i];
            if (layer.parent === null || selectedLayers.indexOf(layer.parent) === -1) {
                // Only include layers that aren't parented to another selected layer
                var position = layer.position.value;
                totalPosition[0] += position[0];
                totalPosition[1] += position[1];
                if (layer.threeDLayer) {
                    totalPosition[2] += position[2];
                    any3D = true;
                }
                count++;
            }
        }

        if (count === 0) {
            alert("All selected layers are parented to other selected layers. No layers to center on.");
            app.endUndoGroup();
            return;
        }

        var centerPosition = [
            totalPosition[0] / count,
            totalPosition[1] / count,
            totalPosition[2] / count
        ];

        // Create the null object
        var nullLayer = comp.layers.addNull();
        nullLayer.name = "Center Null";
        nullLayer.threeDLayer = any3D; // Make null 3D if any selected layer is 3D
        nullLayer.position.setValue(centerPosition);

        // Parent layers to the null, but skip those that are already parented to another selected layer
        for (var i = 0; i < selectedLayers.length; i++) {
            var layer = selectedLayers[i];
            if (layer.parent !== null && selectedLayers.indexOf(layer.parent) !== -1) {
                // Skip this layer because it's parented to another selected layer
                continue;
            }
            layer.parent = nullLayer;
        }

        app.endUndoGroup();
    }

    createCenteredNullForSelection();
}
