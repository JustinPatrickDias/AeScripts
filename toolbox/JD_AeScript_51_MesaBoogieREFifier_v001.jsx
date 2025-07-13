// Set Blending Mode to Difference and Make Guide Layers

app.beginUndoGroup("Set Blending Mode to Difference and Guide Layer");

var comp = app.project.activeItem;

if (!(comp && comp instanceof CompItem)) {
    alert("Please select a composition.");
} else if (comp.selectedLayers.length === 0) {
    alert("Please select at least one layer.");
} else {
    for (var i = 0; i < comp.selectedLayers.length; i++) {
        var layer = comp.selectedLayers[i];

        // Only apply to layers that support blending modes
        if (!(layer.nullLayer || layer instanceof CameraLayer || layer instanceof LightLayer)) {
            try {
                layer.blendingMode = BlendingMode.DIFFERENCE;
            } catch (err) {
                alert("Failed to set blending mode for layer: " + layer.name);
            }
        }

        // Set layer as a guide layer
        try {
            layer.guideLayer = true;
        } catch (err) {
            alert("Failed to set guide layer for: " + layer.name);
        }
    }
}

app.endUndoGroup();
