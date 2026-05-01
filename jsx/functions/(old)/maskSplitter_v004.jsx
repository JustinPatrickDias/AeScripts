(function() {
    var comp = app.project.activeItem;

    // Check if there's an active composition and a selected layer
    if (comp && comp.selectedLayers.length === 1) {
        var selectedLayer = comp.selectedLayers[0];

        app.beginUndoGroup("Create Null, Parent and Preserve Original Parent");

        // Get the index of the selected layer
        var layerIndex = selectedLayer.index;

        // Save the current playhead position
        var originalTime = comp.time;

        // Get the original parent (if any) of the selected layer
        var originalParent = selectedLayer.parent;

        // Create a new null object
        var nullLayer = comp.layers.addNull();
        nullLayer.name = "New Null Object";

        // Move the new null object to the same index as the selected layer
        nullLayer.moveToBeginning();
        nullLayer.moveAfter(comp.layer(layerIndex - 1));

        // If the original layer has a parent, parent the new null object to the same parent
        if (originalParent) {
            nullLayer.parent = originalParent;
        }

        // Move the playhead to the first keyframe (if any)
        var firstKeyframeTime = getFirstKeyframeTime(selectedLayer);
        if (firstKeyframeTime !== null) {
            comp.time = firstKeyframeTime;
        }

        // Copy transform properties to the new null object, including keyframes
        cutPasteTransformProperties(selectedLayer, nullLayer);

        // Parent the selected layer to the new null object
        selectedLayer.parent = nullLayer;

        // Restore the original playhead position
        comp.time = originalTime;

        app.endUndoGroup();
    } else {
        alert("Please select one layer.");
    }

    // Function to get the time of the first keyframe of any transform property
    function getFirstKeyframeTime(layer) {
        var transformProps = ['position', 'scale', 'rotation', 'opacity', 'anchorPoint'];

        for (var i = 0; i < transformProps.length; i++) {
            var prop = layer.transform[transformProps[i]];
            if (prop.numKeys > 0) {
                return prop.keyTime(1); // Return time of the first keyframe
            }
        }
        return null; // No keyframes found
    }

    // Function to cut and paste transform properties (including keyframes)
    function cutPasteTransformProperties(fromLayer, toLayer) {
        var transformProps = ['position', 'scale', 'rotation', 'opacity', 'anchorPoint'];

        for (var i = 0; i < transformProps.length; i++) {
            var propName = transformProps[i];
            var fromProp = fromLayer.transform[propName];
            var toProp = toLayer.transform[propName];

            // Copy static value (non-keyframed value)
            toProp.setValue(fromProp.value);

            // If the property has keyframes, cut and paste them
            if (fromProp.numKeys > 0) {
                // Copy keyframes to the new null object
                for (var k = 1; k <= fromProp.numKeys; k++) {
                    var keyTime = fromProp.keyTime(k);
                    var keyValue = fromProp.keyValue(k);
                    var inType = fromProp.keyInInterpolationType(k);
                    var outType = fromProp.keyOutInterpolationType(k);
                    
                    // Set the keyframe on the null object at the correct time
                    toProp.setValueAtTime(keyTime, keyValue);
                    toProp.setInterpolationTypeAtKey(k, inType, outType);
                }
                
                // Remove keyframes from the original layer after copying
                for (var k = fromProp.numKeys; k >= 1; k--) {
                    fromProp.removeKey(k);
                }
            }
        }
    }
})();
