{
    // Ensure a project is open
    if (app.project !== null) {
        // Start an undo group
        app.beginUndoGroup("Replace Precomps");

        // Get the currently selected items in the project panel
        var selectedItems = app.project.selection;

        if (selectedItems.length > 1) {
            // The first highlighted precomp
            var mainPrecomp = selectedItems[0];

            // Loop through the selected items starting from the second one
            for (var i = 1; i < selectedItems.length; i++) {
                var itemToReplace = selectedItems[i];
                replacePrecompInstances(mainPrecomp, itemToReplace);
            }
        } else {
            alert("Please select at least two precomps in the project panel.");
        }

        // End the undo group
        app.endUndoGroup();
    } else {
        alert("Please open a project first.");
    }

    // Function to replace all instances of a precomp with another precomp
    function replacePrecompInstances(newComp, oldComp) {
        // Iterate through all compositions in the project
        for (var i = 1; i <= app.project.numItems; i++) {
            var comp = app.project.item(i);

            if (comp instanceof CompItem) {
                // Iterate through all layers in the composition
                for (var j = 1; j <= comp.numLayers; j++) {
                    var layer = comp.layer(j);

                    // Check if the layer is a precomp and matches the old precomp
                    if (layer.source === oldComp) {
                        // Replace the layer source with the new precomp
                        layer.replaceSource(newComp, false);
                    }
                }
            }
        }
    }
}
