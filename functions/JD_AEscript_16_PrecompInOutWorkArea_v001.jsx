// Adjust Precomp Work Area Based on In/Out Points from Selected Layers, Skip Time Remapping
(function () {
    app.beginUndoGroup("Adjust Precomp Work Area for Selected Layers");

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

    // To track precomps with different in/out points
    var precompInOutMap = {};

    // Iterate through all selected layers
    for (var i = 0; i < selectedLayers.length; i++) {
        var precompLayer = selectedLayers[i];

        // Check if the layer is a precomp
        if (!(precompLayer.source instanceof CompItem)) {
            alert("One of the selected layers is not a precomposition. Skipping it.");
            continue;
        }

        var precomp = precompLayer.source;

        // Check if time remapping is enabled for the precomp
        if (precompLayer.canApplyTimeRemapping) {
            alert("Error: Time remapping is enabled for one of the selected precomp layers. This is not supported.");
            app.endUndoGroup();
            return;
        }

        var layerInPoint = precompLayer.inPoint;
        var layerOutPoint = precompLayer.outPoint;

        // Check if the source precomp is already in the map
        if (!precompInOutMap.hasOwnProperty(precomp.name)) {
            // Add the first layer's in/out points to the map for this precomp
            precompInOutMap[precomp.name] = {
                source: precomp,
                inPoint: layerInPoint,
                outPoint: layerOutPoint
            };
        } else {
            // Check if this precomp has different in/out points
            var existing = precompInOutMap[precomp.name];
            if (existing.inPoint !== layerInPoint || existing.outPoint !== layerOutPoint) {
                alert("Error: The selected precomp layers reference the same precomp asset, but their in/out points are different.");
                app.endUndoGroup();
                return;
            }
        }

        // Now adjust the work area of the precomp to match the in/out points of this layer
        var workAreaStart = layerInPoint - precompLayer.startTime;
        var workAreaEnd = layerOutPoint - precompLayer.startTime;
        var workAreaDuration = workAreaEnd - workAreaStart;

        precomp.workAreaStart = workAreaStart;
        precomp.workAreaDuration = workAreaDuration;
    }

    app.endUndoGroup();
})();
