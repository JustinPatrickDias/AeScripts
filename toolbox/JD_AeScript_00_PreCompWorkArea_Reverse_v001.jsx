(function updatePrecompInOutPoints() {
    var proj = app.project;
    app.beginUndoGroup("Update Precomp In/Out Points");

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

    // Get the work area start and duration from the precomposition
    var workAreaStart = precomp.workAreaStart;
    var workAreaEnd = workAreaStart + precomp.workAreaDuration;

    // Update the in and out points of the precomp layer
    precompLayer.inPoint = workAreaStart;
    precompLayer.outPoint = workAreaEnd;

    alert("In/Out points updated for precomposition layer: " + precomp.name);
    app.endUndoGroup();
})();
