(function setPrecompDuration() {
    var app_project = app.project;
    var activeItem = app_project.activeItem;

    if (!(activeItem instanceof CompItem) || activeItem.selectedLayers.length === 0) {
        alert("Please select the precomp layers you want to modify.");
        return;
    }

    var selectedLayers = activeItem.selectedLayers;
    var targetDuration = 5.0; // Duration in seconds
    var processedComps = [];

    app.beginUndoGroup("Set Precomp Durations to 5s");

    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];
        
        // Check if the layer is a precomp and we haven't processed this comp yet
        if (layer.source instanceof CompItem) {
            var compSource = layer.source;
            
            // Check to ensure we don't process the same comp twice if it's used multiple times
            var alreadyDone = false;
            for (var c = 0; c < processedComps.length; c++) {
                if (processedComps[c] === compSource.id) {
                    alreadyDone = true;
                    break;
                }
            }

            if (!alreadyDone) {
                compSource.duration = targetDuration;
                processedComps.push(compSource.id);
            }
        }
    }

    app.endUndoGroup();

    if (processedComps.length > 0) {
        alert("Successfully updated " + processedComps.length + " unique precomp(s) to 5 seconds.");
    } else {
        alert("No precomps found in selection.");
    }
})();