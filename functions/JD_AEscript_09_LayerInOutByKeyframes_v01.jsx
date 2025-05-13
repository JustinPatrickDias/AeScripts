// Adjust In and Out Points of Selected Layers to Match Keyframes
(function () {
    app.beginUndoGroup("Adjust Layer In/Out Points");

    var comp = app.project.activeItem;

    // Ensure the active item is a composition
    if (comp === null || !(comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    // Get selected layers
    var selectedLayers = comp.selectedLayers;

    // Ensure at least one layer is selected
    if (selectedLayers.length === 0) {
        alert("Please select at least one layer.");
        return;
    }

    // Recursive function to find keyframe times in a property group
    function findKeyframeTimes(propertyGroup, keyTimes) {
        if (propertyGroup.numProperties === undefined) {
            return;
        }

        for (var i = 1; i <= propertyGroup.numProperties; i++) {
            var property = propertyGroup.property(i);

            if (property.propertyType === PropertyType.PROPERTY) {
                // If property has keyframes
                if (property.numKeys > 0) {
                    keyTimes.push(property.keyTime(1)); // First keyframe
                    keyTimes.push(property.keyTime(property.numKeys)); // Last keyframe
                }
            } else if (property.propertyType === PropertyType.INDEXED_GROUP || property.propertyType === PropertyType.NAMED_GROUP) {
                // Recursively check properties within groups
                findKeyframeTimes(property, keyTimes);
            }
        }
    }

    // Iterate through each selected layer
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];
        var keyTimes = [];

        // Collect all keyframe times
        findKeyframeTimes(layer, keyTimes);

        if (keyTimes.length > 0) {
            // Find earliest and latest keyframe times
            var firstKeyTime = Math.min.apply(null, keyTimes);
            var lastKeyTime = Math.max.apply(null, keyTimes);

            // Adjust layer in/out points
            layer.inPoint = firstKeyTime;
            layer.outPoint = lastKeyTime;
        }
    }

    app.endUndoGroup();
})();
