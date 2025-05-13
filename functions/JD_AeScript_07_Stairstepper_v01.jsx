// After Effects Script: Add Hold Keyframes at Whole Numbers
// Applies to selected properties with highlighted keyframes.

(function () {
    var comp = app.project.activeItem;

    if (!comp || !(comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    app.beginUndoGroup("Add Hold Keyframes");

    var selectedProperties = comp.selectedProperties;

    if (selectedProperties.length === 0) {
        alert("Please select properties with highlighted keyframes.");
        app.endUndoGroup();
        return;
    }

    for (var i = 0; i < selectedProperties.length; i++) {
        var prop = selectedProperties[i];

        if (!prop.isTimeVarying || prop.selectedKeys.length < 2) {
            continue;
        }

        var selectedKeys = prop.selectedKeys;
        var keyTimes = [];

        // Gather selected keyframe times
        for (var j = 0; j < selectedKeys.length; j++) {
            keyTimes.push(prop.keyTime(selectedKeys[j]));
        }

        // Add hold keyframes at whole-number times
        for (var t = Math.ceil(keyTimes[0]); t <= Math.floor(keyTimes[keyTimes.length - 1]); t++) {
            // Check if the time is already in keyTimes
            var isTimeAlreadyKeyed = false;
            for (var k = 0; k < keyTimes.length; k++) {
                if (Math.abs(keyTimes[k] - t) < 0.0001) { // Allow for floating-point precision issues
                    isTimeAlreadyKeyed = true;
                    break;
                }
            }
            if (!isTimeAlreadyKeyed) {
                var value = prop.valueAtTime(t, false);
                prop.setValueAtTime(t, value);
                prop.setInterpolationTypeAtKey(prop.nearestKeyIndex(t), KeyframeInterpolationType.HOLD);
            }
        }

        // Convert original keyframes to hold keyframes
        for (var j = 0; j < selectedKeys.length; j++) {
            var keyIndex = selectedKeys[j];
            prop.setInterpolationTypeAtKey(keyIndex, KeyframeInterpolationType.HOLD);
        }
    }

    app.endUndoGroup();
})();
