(function restackLayersByInPoint() {
    var app_project = app.project;
    var activeItem = app_project.activeItem;

    // 1. Check for selection
    if (!(activeItem instanceof CompItem) || activeItem.selectedLayers.length < 2) {
        alert("Please select at least two layers to re-stack.");
        return;
    }

    var selectedLayers = activeItem.selectedLayers;
    var layerArray = [];

    // 2. Store the layers and their inPoints in an array
    for (var i = 0; i < selectedLayers.length; i++) {
        layerArray.push(selectedLayers[i]);
    }

    app.beginUndoGroup("Re-stack Layers by In-Point");

    // 3. Sort the array based on inPoint (Earliest first)
    layerArray.sort(function(a, b) {
        return a.inPoint - b.inPoint;
    });

    // 4. Move the layers in the timeline
    // Moving them to the top (index 1) in reverse order 
    // ensures the earliest one ends up at the very top.
    for (var j = layerArray.length - 1; j >= 0; j--) {
        layerArray[j].moveToBeginning();
    }

    app.endUndoGroup();

    alert("Re-stacked " + layerArray.length + " layers chronologically.");
})();