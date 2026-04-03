// Consolidate solids by color and dimensions across the entire project
(function consolidateSolidsInProject() {
    app.beginUndoGroup("Consolidate Solids");

    var solidMap = {};
    var projectItems = app.project.items;

    // Loop through all project items in the project panel
    for (var i = 1; i <= projectItems.length; i++) {
        var item = projectItems[i];
        
        // Check if the item is a solid
        if (item instanceof FootageItem && item.mainSource instanceof SolidSource) {
            var solid = item;
            var solidKey = solid.width + "x" + solid.height + "_" + solid.mainSource.color.toString();

            // Check if we've already encountered a solid with the same dimensions and color
            if (!solidMap[solidKey]) {
                // Store the first solid we encounter with this key
                solidMap[solidKey] = solid;
            } else {
                // Replace all instances of the current solid with the consolidated one
                replaceSolidInstancesInProject(solid, solidMap[solidKey]);
                // Optionally, remove the duplicate solid from the project panel
                solid.remove();
            }
        }
    }

    app.endUndoGroup();

    // Function to replace all instances of a solid in all comps across the project
    function replaceSolidInstancesInProject(oldSolid, newSolid) {
        // Loop through all project items again to replace solid instances in compositions
        for (var j = 1; j <= projectItems.length; j++) {
            var compItem = projectItems[j];
            if (compItem instanceof CompItem) {
                // Loop through layers in each comp
                for (var k = 1; k <= compItem.numLayers; k++) {
                    var layer = compItem.layer(k);
                    // Check if the layer's source matches the old solid
                    if (layer.source === oldSolid) {
                        layer.replaceSource(newSolid, false); // Replace source without resetting layer properties
                    }
                }
            }
        }
    }
})();
