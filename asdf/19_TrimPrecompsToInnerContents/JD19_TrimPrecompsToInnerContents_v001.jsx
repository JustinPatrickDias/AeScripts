(function trimPrecompsToContent() {
    var app_project = app.project;
    var activeItem = app_project.activeItem;

    // 1. Check for selection
    if (!(activeItem instanceof CompItem) || activeItem.selectedLayers.length === 0) {
        alert("Please select one or more precomp layers.");
        return;
    }

    app.beginUndoGroup("Trim Precomps to Inner Content");

    var selectedLayers = activeItem.selectedLayers;
    var processedCount = 0;

    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];

        // 2. Only process layers that are precomps (CompItem)
        if (layer.source instanceof CompItem) {
            var innerComp = layer.source;
            var innerLayers = innerComp.layers;

            if (innerLayers.length === 0) continue;

            // 3. Find the true bounds of the internal layers
            var earliestIn = Infinity;
            var latestOut = -Infinity;

            for (var j = 1; j <= innerLayers.length; j++) {
                var curr = innerLayers[j];
                // Skip adjustment layers or nulls if you prefer, but usually best to include all
                if (curr.inPoint < earliestIn) earliestIn = curr.inPoint;
                if (curr.outPoint > latestOut) latestOut = curr.outPoint;
            }

            // 4. Adjust the layer in the MAIN composition
            // We shift the 'startTime' based on the internal offset 
            // and set the in/out points to match the content duration.
            
            var originalIn = layer.inPoint;
            
            // Set the new duration/timing
            layer.inPoint = layer.startTime + earliestIn;
            layer.outPoint = layer.startTime + latestOut;
            
            processedCount++;
        }
    }

    app.endUndoGroup();

    if (processedCount > 0) {
        alert("Successfully timed " + processedCount + " precomps to their internal layers.");
    } else {
        alert("No precomps were found in your selection.");
    }
})();