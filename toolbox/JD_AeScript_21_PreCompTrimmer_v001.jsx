(function () {
    var proj = app.project;
    if (!proj) {
        alert("No project open.");
        return;
    }

    if (!(proj.activeItem && proj.activeItem instanceof CompItem)) {
        alert("Please select a comp in the timeline.");
        return;
    }

    var outerComp = proj.activeItem;

    if (proj.selection.length !== 1 || !(proj.selection[0] instanceof CompItem)) {
        alert("Please select exactly one precomp in the Project panel.");
        return;
    }

    var selectedPrecomp = proj.selection[0];
    var targetLayer = null;

    // Find the first layer in the outer comp using the selected precomp
    for (var i = 1; i <= outerComp.numLayers; i++) {
        var layer = outerComp.layer(i);
        if (layer.source === selectedPrecomp) {
            targetLayer = layer;
            break;
        }
    }

    if (!targetLayer) {
        alert("Selected precomp is not used in the active comp.");
        return;
    }

    app.beginUndoGroup("Trim Precomp to Layer");

    // Store original inPoint to preserve timing
    var originalInPoint = targetLayer.inPoint;
    var layerDuration = targetLayer.outPoint - targetLayer.inPoint;

    // Trim the precomp to match layer duration
    var precomp = selectedPrecomp;
    var timeShift = -originalInPoint;

    for (var j = 1; j <= precomp.numLayers; j++) {
        precomp.layer(j).startTime += timeShift;
    }

    precomp.duration = layerDuration;
    precomp.workAreaStart = 0;
    precomp.workAreaDuration = layerDuration;

    // Reset layer timing in outer comp
    targetLayer.startTime = originalInPoint; // Keeps visual alignment
    targetLayer.inPoint = 0;                 // Use full source from beginning
    // DO NOT SET outPoint — let it default to source duration

    app.endUndoGroup();
})();
