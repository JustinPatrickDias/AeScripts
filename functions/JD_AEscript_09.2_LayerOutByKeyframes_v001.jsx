// Adjust Layer Out Point to Match Last Keyframe
(function () {
    app.beginUndoGroup("Adjust Layer Out Point");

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
        alert("Please select at least one layers.");
        return;
    }

    // Recursive function to find the latest keyframe time in a property group
    function findLastKeyTime(propertyGroup) {
        var lastKeyTime = null;

        if (propertyGroup.numProperties === undefined) {
            return lastKeyTime;
        }

        for (var i = 1; i <= propertyGroup.numProperties; i++) {
            var property = propertyGroup.property(i);

            if (property.propertyType === PropertyType.PROPERTY) {
                // If property has keyframes
                if (property.numKeys > 0) {
                    var keyTime = property.keyTime(property.numKeys); // Last keyframe
                    if (lastKeyTime === null || keyTime > lastKeyTime) {
                        lastKeyTime = keyTime;
                    }
                }
            } else if (property.propertyType === PropertyType.INDEXED_GROUP || property.propertyType === PropertyType.NAMED_GROUP) {
                // Recursively check properties within groups
                var nestedLastKeyTime = findLastKeyTime(property);
                if (nestedLastKeyTime !== null && (lastKeyTime === null || nestedLastKeyTime > lastKeyTime)) {
                    lastKeyTime = nestedLastKeyTime;
                }
            }
        }

        return lastKeyTime;
    }

    // Iterate through each selected layer
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];

        // Find the latest keyframe time
        var lastKeyTime = findLastKeyTime(layer);

        // Adjust layer out point if a keyframe exists
        if (lastKeyTime !== null) {
            layer.outPoint = lastKeyTime;
        }
    }

    app.endUndoGroup();
})();
