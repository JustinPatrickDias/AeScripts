// Copy Paste Keyframe Velocity
// Copies velocity settings from selected keyframes and pastes to other selected keyframes

(function() {
    var comp = app.project.activeItem;
    
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }
    
    var selectedLayers = comp.selectedLayers;
    if (selectedLayers.length === 0) {
        alert("Please select a layer.");
        return;
    }
    
    var selectedProps = comp.selectedProperties;
    if (selectedProps.length === 0) {
        alert("Please select a property with keyframes.");
        return;
    }
    
    var prop = selectedProps[0];
    
    if (prop.numKeys === 0) {
        alert("Selected property has no keyframes.");
        return;
    }
    
    // Storage for velocity data
    var velocityData = [];
    
    // Main menu
    var action = prompt("Type 'copy' to copy velocities or 'paste' to paste velocities:", "copy");
    
    if (action === null) return;
    action = action.toLowerCase();
    
    app.beginUndoGroup("Copy/Paste Keyframe Velocity");
    
    if (action === "copy") {
        // Copy velocity from selected keyframes
        var selectedKeys = [];
        for (var i = 1; i <= prop.numKeys; i++) {
            if (prop.keySelected(i)) {
                selectedKeys.push(i);
            }
        }
        
        if (selectedKeys.length === 0) {
            alert("No keyframes selected. Please select keyframes in the timeline.");
            app.endUndoGroup();
            return;
        }
        
        for (var j = 0; j < selectedKeys.length; j++) {
            var keyIndex = selectedKeys[j];
            var inInterp = prop.keyInInterpolationType(keyIndex);
            var outInterp = prop.keyOutInterpolationType(keyIndex);
            
            var velocityInfo = {
                inInterp: inInterp,
                outInterp: outInterp
            };
            
            // Only get temporal ease if bezier interpolation
            if (inInterp === KeyframeInterpolationType.BEZIER || outInterp === KeyframeInterpolationType.BEZIER) {
                var inEase = prop.keyInTemporalEase(keyIndex);
                var outEase = prop.keyOutTemporalEase(keyIndex);
                velocityInfo.inEase = inEase;
                velocityInfo.outEase = outEase;
            }
            
            // Store spatial tangent info if it's a spatial property
            if (prop.isSpatial) {
                velocityInfo.inSpatialTangent = prop.keyInSpatialTangent(keyIndex);
                velocityInfo.outSpatialTangent = prop.keyOutSpatialTangent(keyIndex);
            }
            
            velocityData.push(velocityInfo);
        }
        
        // Store in a global variable (hacky but works for script session)
        $.global.copiedVelocities = velocityData;
        alert("Copied velocity from " + selectedKeys.length + " keyframe(s).");
        
    } else if (action === "paste") {
        // Paste velocity to selected keyframes
        if (!$.global.copiedVelocities || $.global.copiedVelocities.length === 0) {
            alert("No velocity data copied. Please copy velocities first.");
            app.endUndoGroup();
            return;
        }
        
        var selectedKeys = [];
        for (var i = 1; i <= prop.numKeys; i++) {
            if (prop.keySelected(i)) {
                selectedKeys.push(i);
            }
        }
        
        if (selectedKeys.length === 0) {
            alert("No keyframes selected. Please select keyframes to paste velocity to.");
            app.endUndoGroup();
            return;
        }
        
        var copiedData = $.global.copiedVelocities;
        
        for (var j = 0; j < selectedKeys.length; j++) {
            var keyIndex = selectedKeys[j];
            // Use modulo to cycle through copied data if more keys selected than copied
            var dataIndex = j % copiedData.length;
            var velocityInfo = copiedData[dataIndex];
            
            // Set interpolation types
            prop.setInterpolationTypeAtKey(keyIndex, velocityInfo.inInterp, velocityInfo.outInterp);
            
            // Set temporal ease if available
            if (velocityInfo.inEase && velocityInfo.outEase) {
                prop.setTemporalEaseAtKey(keyIndex, velocityInfo.inEase, velocityInfo.outEase);
            }
            
            // Set spatial tangents if available
            if (velocityInfo.inSpatialTangent && velocityInfo.outSpatialTangent) {
                prop.setSpatialTangentsAtKey(keyIndex, velocityInfo.inSpatialTangent, velocityInfo.outSpatialTangent);
            }
        }
        
        alert("Pasted velocity to " + selectedKeys.length + " keyframe(s).");
    } else {
        alert("Invalid action. Please type 'copy' or 'paste'.");
    }
    
    app.endUndoGroup();
})();