// Rename Layers based on applied effects, prefix with "FX_", and set label color to Fuchsia
(function renameLayersByEffects()
{
    var comp = app.project.activeItem;

    // Check if the active item is a composition
    if (!(comp && comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    var selectedLayers = comp.selectedLayers;

    // Check if layers are selected
    if (selectedLayers.length === 0) {
        alert("No layers selected. Please select layers.");
        return;
    }

    app.beginUndoGroup("Adjustment Layer FX Namer");

    var errors = [];

    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];

        var effects = layer.property("Effects");

        // Check if the layer has effects
        if (effects.numProperties === 0) {
            errors.push("Layer " + layer.name + " has no effects applied.");
            continue;
        }

        // Gather effect names
        var effectNames = [];
        for (var j = 1; j <= effects.numProperties; j++) {
            effectNames.push(effects.property(j).name);
        }

        // Rename layer with FX_ prefix and effect names
        layer.name = "FX_" + effectNames.join(", ");

        // Set label color to Fuchsia (label index 13)
        layer.label = 13;
    }

    app.endUndoGroup();

    if (errors.length > 0) {
        alert("ERROR:\n\n" + errors.join("\n"));
    }
})();
