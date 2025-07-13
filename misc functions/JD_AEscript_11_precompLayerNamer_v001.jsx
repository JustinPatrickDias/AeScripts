// After Effects Script: Copy Layer Name to Source Name

(function copyLayerNameToSourceName() {
    // Get the active composition
    var comp = app.project.activeItem;

    // Check if there is an active composition
    if (!(comp && comp instanceof CompItem)) {
        alert("Please select a composition and a layer to run this script.");
        return;
    }

    // Check if a layer is selected
    if (comp.selectedLayers.length === 0) {
        alert("Please select at least one layer.");
        return;
    }

    app.beginUndoGroup("Copy Layer Name to Source Name");

    var sourceNameMap = {}; // To track sources and their associated layer names

    for (var i = 0; i < comp.selectedLayers.length; i++) {
        var layer = comp.selectedLayers[i];

        // Check if the layer has a source that supports renaming
        if (layer.source && (layer.source instanceof FootageItem || layer.source instanceof CompItem)) {
            var source = layer.source;

            // Check if the source is already in the map
            if (source.id in sourceNameMap) {
                if (sourceNameMap[source.id] !== layer.name) {
                    alert(
                        "Conflict detected: Layer \"" + layer.name + "\" and Layer \"" + sourceNameMap[source.id] + "\" reference the same source but have different names."
                    );
                    continue;
                }
            } else {
                // Add the source and layer name to the map
                sourceNameMap[source.id] = layer.name;
            }

            try {
                source.name = layer.name;
            } catch (e) {
                alert("Could not rename source for layer: " + layer.name);
            }
        } else {
            alert("Layer \"" + layer.name + "\" does not have a renameable source.");
        }
    }

    app.endUndoGroup();
})();
