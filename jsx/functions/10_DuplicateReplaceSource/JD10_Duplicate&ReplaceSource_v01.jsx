(function() {
    // Ensure something is selected
    if (app.project.activeItem == null || !(app.project.activeItem instanceof CompItem)) {
        alert("Please select some layers in a composition.");
        return;
    }

    var comp = app.project.activeItem;
    var selectedLayers = comp.selectedLayers;

    if (selectedLayers.length === 0) {
        alert("Please select at least one layer.");
        return;
    }

    app.beginUndoGroup("Duplicate and Replace Selected Layers");

    // Keep track of already duplicated sources
    var duplicatedSources = {};

    // Loop through the selected layers
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];
        var source = layer.source;

        // Only process layers with a source (AVLayer)
        if (source != null) {
            var sourceId = source.id;

            // Check if we have already duplicated this source
            if (!duplicatedSources[sourceId]) {
                // Duplicate the source in the project panel
                var duplicatedSource = source.duplicate();
                
                // Store the duplicated source reference
                duplicatedSources[sourceId] = duplicatedSource;
            }

            // Replace the layer's source with the duplicated source
            layer.replaceSource(duplicatedSources[sourceId], false);
        }
    }

    app.endUndoGroup();
})();
