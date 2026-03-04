// Function to update layer label colors
function updateLayerLabelColors() {
    // Set the blue label index to 8 (since it's blue in your setup)
    var blueLabelIndex = 8;
    
    // Loop through all compositions in the project
    for (var i = 1; i <= app.project.numItems; i++) {
        var item = app.project.item(i);
        // Check if the item is a composition
        if (item instanceof CompItem) {
            var comp = item;
            app.beginUndoGroup("Update Layer Label Colors");

            // Loop through all layers in the composition
            for (var j = 1; j <= comp.numLayers; j++) {
                var layer = comp.layer(j);

                // Check if the layer is a shape layer
                if (layer.matchName === "ADBE Vector Layer") {
                    // Set the label color to blue (index 8)
                    layer.label = blueLabelIndex;
                } 
                // For other layers with a source (Footage, Comp, etc.), match source label color
                else if (layer.source) {
                    var source = layer.source;
                    // Set the layer's label to match its source label in the project panel
                    layer.label = source.label;
                }
            }

            app.endUndoGroup();
        }
    }
}

// Run the function
updateLayerLabelColors();
