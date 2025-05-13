// Adjust Layer In Point to Match First Keyframe
(function () {
    app.beginUndoGroup("Adjust Layer In Point");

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

    // Recursive function to find the earliest keyframe time in a property group
    function findFirstKeyTime(propertyGroup) {
        var firstKeyTime = null;

        if (propertyGroup.numProperties === undefined) {
            return firstKeyTime;
        }

        for (var i = 1; i <= propertyGroup.numProperties; i++) {
            var property = propertyGroup.property(i);

            if (property.propertyType === PropertyType.PROPERTY) {
                // If property has keyframes
                if (property.numKeys > 0) {
                    var keyTime = property.keyTime(1); // First keyframe
                    if (firstKeyTime === null || keyTime < firstKeyTime) {
                        firstKeyTime = keyTime;
                    }
                }
            } else if (property.propertyType === PropertyType.INDEXED_GROUP || property.propertyType === PropertyType.NAMED_GROUP) {
                // Recursively check properties within groups
                var nestedFirstKeyTime = findFirstKeyTime(property);
                if (nestedFirstKeyTime !== null && (firstKeyTime === null || nestedFirstKeyTime < firstKeyTime)) {
                    firstKeyTime = nestedFirstKeyTime;
                }
            }
        }

        return firstKeyTime;
    }

    // Iterate through each selected layer
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];

        // Find the earliest keyframe time
        var firstKeyTime = findFirstKeyTime(layer);

        // Adjust layer in point if a keyframe exists
        if (firstKeyTime !== null) {
            layer.inPoint = firstKeyTime;
        }
    }

    app.endUndoGroup();
})();
