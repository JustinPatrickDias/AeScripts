(function createMarkersAtInPoints() {
    var app_project = app.project;
    var activeItem = app_project.activeItem;

    // 1. Basic check for active composition and selection
    if (!(activeItem instanceof CompItem)) {
        alert("Please open a composition first.");
        return;
    }

    var selectedLayers = activeItem.selectedLayers;
    if (selectedLayers.length === 0) {
        alert("Please select the layers you want to mark.");
        return;
    }

    app.beginUndoGroup("Create Markers at In-Points");

    var markerCount = 0;

    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];
        var inTime = layer.inPoint;

        // 2. Create a new Marker object
        // We use the layer's name as the marker comment for easy reference
        var myMarker = new MarkerValue(layer.name);
        
        // 3. Apply the marker to the Composition (the timeline ruler)
        activeItem.markerProperty.setValueAtTime(inTime, myMarker);
        
        markerCount++;
    }

    app.endUndoGroup();

    if (markerCount > 0) {
        alert("Added " + markerCount + " markers to the composition timeline.");
    }
})();