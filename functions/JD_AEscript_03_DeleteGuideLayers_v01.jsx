// After Effects script to unlock and delete all guide layers from selected comps
(function() {
    // Ensure there is an active project
    if (app.project === null) {
        alert("No project open!");
        return;
    }

    // Start undo group
    app.beginUndoGroup("Delete Guide Layers");

    // Get the selected items in the project panel
    var selectedItems = app.project.selection;
    
    // Loop through selected items
    for (var i = 0; i < selectedItems.length; i++) {
        var comp = selectedItems[i];
        
        // Check if the item is a composition
        if (comp instanceof CompItem) {
            // Loop through the layers in the composition
            for (var j = comp.numLayers; j >= 1; j--) {
                var layer = comp.layer(j);
                
                // Check if the layer is a guide layer
                if (layer.guideLayer) {
                    // Unlock the layer if it's locked
                    if (layer.locked) {
                        layer.locked = false;
                    }
                    
                    // Remove the guide layer
                    layer.remove();
                }
            }
        }
    }

    // End undo group
    app.endUndoGroup();
})();
