// Rename Layers based on applied effects
(function renameLayersByEffects() {
    // Get the active composition
    var comp = app.project.activeItem;

    // Check if the active item is a composition
    if (!(comp && comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    // Get the selected layers
    var selectedLayers = comp.selectedLayers;

    // Check if layers are selected
    if (selectedLayers.length === 0) {
        alert("No layers selected. Please select layers.");
        return;
    }

    // Start undo group for better undo management
    app.beginUndoGroup("Rename Layers");

    var errors = [];

    // Loop through selected layers
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];

        // Check if the layer has effects
        if (layer.property("Effects").numProperties === 0) {
            errors.push("Layer " + layer.name + " has no effects applied.");
            continue;
        }

        // Gather effect names
        var effectNames = [];
        for (var j = 1; j <= layer.property("Effects").numProperties; j++) {
            effectNames.push(layer.property("Effects").property(j).name);
        }

        // Rename the layer based on effects
        layer.name = effectNames.join(", ");
    }

    app.endUndoGroup();

    // Display errors, if any
    if (errors.length > 0) {
        alert("Some issues were found:\n\n" + errors.join("\n"));
    }
})();
