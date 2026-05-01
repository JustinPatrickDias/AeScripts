// Update Precomp Start Timecodes
// This script updates the start timecode of selected precomps to match their start time in the parent comp

(function updatePrecompTimecodes() {
    app.beginUndoGroup("Update Precomp Start Timecodes");
    
    try {
        var comp = app.project.activeItem;
        
        // Check if we have an active composition
        if (!comp || !(comp instanceof CompItem)) {
            alert("Please select a composition.");
            return;
        }
        
        var selectedLayers = comp.selectedLayers;
        
        if (selectedLayers.length === 0) {
            alert("Please select at least one precomp layer.");
            return;
        }
        
        var updatedCount = 0;
        var skippedCount = 0;
        
        for (var i = 0; i < selectedLayers.length; i++) {
            var layer = selectedLayers[i];
            
            // Check if the layer's source is a composition (precomp)
            if (layer.source && layer.source instanceof CompItem) {
                var precomp = layer.source;
                var layerStartTime = layer.startTime;
                
                // Get the outer comp's display start time (e.g., 1 hour)
                var outerCompStartTime = comp.displayStartTime;
                
                // Set the precomp's display start time:
                // outer comp's start time + where the layer starts in the outer comp
                precomp.displayStartTime = outerCompStartTime + layerStartTime;
                
                updatedCount++;
            } else {
                skippedCount++;
            }
        }
        
        var message = "Updated " + updatedCount + " precomp(s).";
        if (skippedCount > 0) {
            message += "\nSkipped " + skippedCount + " non-precomp layer(s).";
        }
        
        alert(message);
        
    } catch (e) {
        alert("Error: " + e.toString());
    }
    
    app.endUndoGroup();
})();