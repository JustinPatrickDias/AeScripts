(function matchLayerLabelsToSource() {
    var app_project = app.project;

    app.beginUndoGroup("Match Labels to Source");

    var compCount = 0;
    var layerCount = 0;

    // 1. Loop through every item in the Project Panel
    for (var i = 1; i <= app_project.numItems; i++) {
        var currentItem = app_project.item(i);

        // 2. Check if the item is a Composition
        if (currentItem instanceof CompItem) {
            compCount++;
            
            // 3. Loop through every layer in that composition
            for (var j = 1; j <= currentItem.numLayers; j++) {
                var currentLayer = currentItem.layer(j);

                // 4. Check if the layer has a source (skips Nulls/Adjustment Layers/Text)
                // If you want to include layers without sources, they don't have a Project Item to match.
                if (currentLayer.source != null) {
                    var sourceLabel = currentLayer.source.label;
                    
                    // Only update if they don't already match to save processing
                    if (currentLayer.label !== sourceLabel) {
                        currentLayer.label = sourceLabel;
                        layerCount++;
                    }
                }
            }
        }
    }

    app.endUndoGroup();

    if (layerCount > 0) {
        alert("Synced " + layerCount + " layers across " + compCount + " compositions.");
    } else {
        alert("All layers already match their source labels.");
    }
})();