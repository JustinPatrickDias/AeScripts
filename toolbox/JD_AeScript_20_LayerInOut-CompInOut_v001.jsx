{
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) {
        alert("Please select a composition.");
    } else if (comp.selectedLayers.length === 0) {
        alert("Please select one or more layers.");
    } else {
        app.beginUndoGroup("Match Comp In/Out to Layers");

        var layers = comp.selectedLayers;
        var earliestInPoint = layers[0].inPoint;
        var latestOutPoint = layers[0].outPoint;

        for (var i = 1; i < layers.length; i++) {
            if (layers[i].inPoint < earliestInPoint) {
                earliestInPoint = layers[i].inPoint;
            }
            if (layers[i].outPoint > latestOutPoint) {
                latestOutPoint = layers[i].outPoint;
            }
        }

        // Set work area
        comp.workAreaStart = earliestInPoint;
        comp.workAreaDuration = latestOutPoint - earliestInPoint;

        app.endUndoGroup();
    }
}
