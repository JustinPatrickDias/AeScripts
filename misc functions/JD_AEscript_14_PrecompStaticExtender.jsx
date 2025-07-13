// Change Duration of Selected Compositions to Exactly 10 Minutes
(function changeCompDuration() {
    // Define the target duration in seconds (10 minutes = 600 seconds)
    var targetDurationInSeconds = 600;

    // Ensure we are working within a project and items are selected
    if (app.project && app.project.selection.length > 0) {
        app.beginUndoGroup("Change Compositions Duration");

        // Loop through all selected items
        for (var i = 0; i < app.project.selection.length; i++) {
            var item = app.project.selection[i];

            // Process only CompItems
            if (item instanceof CompItem) {
                var comp = item;

                // Get the frame rate of the composition
                var frameRate = Math.round(comp.frameRate); // Round the frame rate to avoid fractional frame issues

                // Calculate the exact number of frames for 10 minutes
                var totalFrames = targetDurationInSeconds * frameRate;

                // Calculate the exact duration based on total frames
                var exactDuration = totalFrames / frameRate;

                // Update the composition duration
                comp.duration = exactDuration;

                // Update the in and out points of all layers in the composition
                for (var j = 1; j <= comp.numLayers; j++) {
                    var layer = comp.layer(j);

                    // Adjust the in point (start time) and out point (end time)
                    layer.inPoint = 0; // Start at the beginning of the composition
                    layer.outPoint = exactDuration; // End at the composition's new duration
                }
            }
        }

        app.endUndoGroup();
    } else {
        // Show an error alert if no items are selected
        alert("Please select one or more compositions to run this script.");
    }
})();
