// Adjust Precomp In/Out Points in Outer Comp for All Selected Precomps
(function () {
    app.beginUndoGroup("Adjust Precomp In/Out Points for Selected Layers");

    // Ensure a composition is selected
    var activeComp = app.project.activeItem;
    if (!(activeComp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    // Ensure layers are selected
    var selectedLayers = activeComp.selectedLayers;
    if (selectedLayers.length === 0) {
        alert("Please select one or more precomp layers in the active composition.");
        return;
    }

    // Iterate through all selected layers
    for (var i = 0; i < selectedLayers.length; i++) {
        var precompLayer = selectedLayers[i];

        // Check if the layer is a precomp
        if (!(precompLayer.source instanceof CompItem)) {
            alert("One of the selected layers is not a precomposition. Skipping it.");
            continue;
        }

        // Get the source precomp and its work area
        var precomp = precompLayer.source;
        var workAreaStart = precomp.workAreaStart;
        var workAreaEnd = workAreaStart + precomp.workAreaDuration;

        // Adjust the in and out points of the precomp layer in the outer comp
        var layerStartTime = precompLayer.startTime;
        precompLayer.inPoint = layerStartTime + workAreaStart;
        precompLayer.outPoint = layerStartTime + workAreaEnd;
    }

    app.endUndoGroup();
})();
