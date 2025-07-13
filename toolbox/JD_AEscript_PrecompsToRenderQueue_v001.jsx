{
    // Check if a composition is selected
    var comp = app.project.activeItem;
    if (comp && comp instanceof CompItem) {
        app.beginUndoGroup("Add Precomps to Render Queue");

        // Loop through all layers in the composition
        for (var i = 1; i <= comp.numLayers; i++) {
            var layer = comp.layer(i);

            // Check if the layer is a precomp (Layer source is a comp)
            if (layer.source instanceof CompItem) {
                var precomp = layer.source;

                // Add the precomp to the render queue if it's not already added
                var alreadyInQueue = false;
                for (var j = 1; j <= app.project.renderQueue.numItems; j++) {
                    if (app.project.renderQueue.item(j).comp == precomp) {
                        alreadyInQueue = true;
                        break;
                    }
                }

                // If not already in queue, add it
                if (!alreadyInQueue) {
                    app.project.renderQueue.items.add(precomp);
                }
            }
        }

        app.endUndoGroup();
    } else {
        alert("Please select a composition.");
    }
}
