{
    function splitLayerByMasks() {
        var comp = app.project.activeItem;

        if (!(comp instanceof CompItem)) {
            alert("Please select a composition.");
            return;
        }

        if (comp.selectedLayers.length === 0) {
            alert("Please select a layer with masks.");
            return;
        }

        app.beginUndoGroup("Split Layer by Masks");

        var selectedLayer = comp.selectedLayers[0];
        var maskProps = selectedLayer.property("ADBE Mask Parade");

        if (!maskProps || maskProps.numProperties === 0) {
            alert("The selected layer has no masks.");
            app.endUndoGroup();
            return;
        }

        // Get the original layer's parent and index
        var originalParent = selectedLayer.parent;
        var originalIndex = selectedLayer.index+1;

        // Create a null object
        var nullLayer = comp.layers.addNull();
        nullLayer.name = selectedLayer.name + " - Controller";

        // Match the null's transform properties to the original layer
        nullLayer.transform.position.setValue(selectedLayer.transform.position.value);
        nullLayer.transform.anchorPoint.setValue(selectedLayer.transform.anchorPoint.value);
        nullLayer.transform.scale.setValue(selectedLayer.transform.scale.value);
        nullLayer.transform.rotation.setValue(selectedLayer.transform.rotation.value);

        // Set the null's parenting if the original layer was parented
        if (originalParent !== null) {
            nullLayer.parent = originalParent;
        }

        // Store the new layers
        var newLayers = [];

        // Duplicate the layer for each mask
        for (var i = maskProps.numProperties; i >= 1; i--) {
            var mask = maskProps.property(i);

            // Duplicate the layer
            var newLayer = selectedLayer.duplicate();

            // Remove all other masks from the duplicated layer
            for (var j = maskProps.numProperties; j >= 1; j--) {
                if (j !== i) {
                    newLayer.property("ADBE Mask Parade").property(j).remove();
                }
            }

            // Rename the new layer to match the mask name
            newLayer.name = mask.name;

            // Parent the new layer to the null
            newLayer.parent = nullLayer;

            // Store the new layer for reordering
            newLayers.push(newLayer);
        }

        // Delete the original layer
        selectedLayer.remove();

        // Move the null object to the original layer's position
        // Use `moveBefore` to place it correctly
        if (originalIndex <= comp.numLayers) {
            nullLayer.moveBefore(comp.layer(originalIndex));
        } else {
            nullLayer.moveToEnd();
        }

        app.endUndoGroup();
    }

    splitLayerByMasks();
}
