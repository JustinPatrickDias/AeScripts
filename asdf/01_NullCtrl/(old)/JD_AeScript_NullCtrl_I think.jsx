// Ensure something is selected
if (app.project.activeItem && app.project.activeItem.selectedLayers.length > 0) {
    app.beginUndoGroup("Create Null and Parent Layers");

    var comp = app.project.activeItem; // Get the active composition
    var selectedLayers = comp.selectedLayers; // Get the selected layers
    var smallestIndex = Math.min.apply(null, selectedLayers.map(function(layer) { return layer.index; })); // Find smallest index

    // Create a new null object
    var nullLayer = comp.layers.addNull();
    nullLayer.name = "ctrl"; // Rename it to "ctrl"
    nullLayer.moveBefore(comp.layer(smallestIndex + 1)); // Move it to one index after the smallest selected layer

    // Parent all selected layers to the new null object
    for (var i = 0; i < selectedLayers.length; i++) {
        selectedLayers[i].parent = nullLayer;
    }

    app.endUndoGroup();
} else {
    alert("Please select at least one layer.");
}
