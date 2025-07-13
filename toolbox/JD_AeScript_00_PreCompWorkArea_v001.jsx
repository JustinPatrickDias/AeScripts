(function updatePrecompWorkArea() {
    var proj = app.project;
    app.beginUndoGroup("Update Precomp Work Area");

    if (!(proj && proj.activeItem && proj.activeItem instanceof CompItem)) {
        alert("Please select a precomposition layer within a composition.");
        app.endUndoGroup();
        return;
    }

    var comp = proj.activeItem;
    var selectedLayers = comp.selectedLayers;

    if (selectedLayers.length !== 1 || !(selectedLayers[0].source instanceof CompItem)) {
        alert("Please select exactly one precomposition layer.");
        app.endUndoGroup();
        return;
    }

    var precompLayer = selectedLayers[0];
    var precomp = precompLayer.source;

    if (precompLayer.timeRemapEnabled) {
        alert("Error: The selected precomposition has time remapping enabled.");
        app.endUndoGroup();
        return;
    }

    // Calculate the in and out times of the precomp layer
    var inTime = precompLayer.inPoint;
    var outTime = precompLayer.outPoint;

    // Update the work area of the precomposition
    precomp.workAreaStart = inTime;
    precomp.workAreaDuration = outTime - inTime;

    app.endUndoGroup();
})();
