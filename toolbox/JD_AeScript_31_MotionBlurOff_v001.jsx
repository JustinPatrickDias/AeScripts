// After Effects Script: Turn off comp-level motion blur inside selected precomps

app.beginUndoGroup("Turn Off Motion Blur in Selected Precomps");

var activeComp = app.project.activeItem;

if (!(activeComp instanceof CompItem)) {
    alert("Please select a composition.");
} else {
    var selectedLayers = activeComp.selectedLayers;

    if (selectedLayers.length === 0) {
        alert("Please select one or more precomp layers.");
    } else {
        for (var i = 0; i < selectedLayers.length; i++) {
            var layer = selectedLayers[i];

            // Only process precomp layers
            if (layer.source instanceof CompItem) {
                var precomp = layer.source;

                // Disable comp-level motion blur (the one next to graph editor)
                precomp.motionBlur = false;
            }
        }
    }
}

app.endUndoGroup();
