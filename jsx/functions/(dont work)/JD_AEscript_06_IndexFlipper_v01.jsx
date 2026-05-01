(function flipLayerOrder() {
    // Get the active composition
    var comp = app.project.activeItem;

    if (!(comp && comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    // Get the selected layers
    var selectedLayers = comp.selectedLayers;

    if (selectedLayers.length < 2) {
        alert("Please select at least two layers.");
        return;
    }

    app.beginUndoGroup("Flip Layer Order");

    // Get the indices of the selected layers
    var layerIndices = selectedLayers.map(function(layer) {
        return layer.index;
    });

    // Reverse the indices
    var reversedIndices = layerIndices.reverse();

    // Move the layers to their new positions
    for (var i = 0; i < reversedIndices.length; i++) {
        comp.layer(reversedIndices[i]).moveToBeginning();
    }

    app.endUndoGroup();
})();
