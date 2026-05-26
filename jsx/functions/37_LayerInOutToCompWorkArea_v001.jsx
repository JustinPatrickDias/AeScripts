// LayerInOutToCompWorkArea.jsx
// Sets the active comp's work area to span the in/out points of the selected layer(s).
// With multiple layers selected, the work area starts at the earliest inPoint
// and ends at the latest outPoint across the selection.

(function layerInOutToCompWorkArea() {

    var comp = app.project.activeItem;

    if (!comp || !(comp instanceof CompItem)) {
        alert("No active composition. Open a comp and select one or more layers.");
        return;
    }

    var selected = comp.selectedLayers;

    if (!selected || selected.length === 0) {
        alert("No layers selected. Select one or more layers in the comp.");
        return;
    }

    var minIn = selected[0].inPoint;
    var maxOut = selected[0].outPoint;

    for (var i = 1; i < selected.length; i++) {
        if (selected[i].inPoint < minIn) {
            minIn = selected[i].inPoint;
        }
        if (selected[i].outPoint > maxOut) {
            maxOut = selected[i].outPoint;
        }
    }

    // Clamp to comp bounds so AE doesn't reject the assignment
    if (minIn < 0) {
        minIn = 0;
    }
    if (maxOut > comp.duration) {
        maxOut = comp.duration;
    }

    var duration = maxOut - minIn;

    if (duration <= 0) {
        alert("Selected layer(s) have zero or negative duration within the comp.");
        return;
    }

    app.beginUndoGroup("Layer In/Out To Comp Work Area");

    comp.workAreaStart = minIn;
    comp.workAreaDuration = duration;

    app.endUndoGroup();

})();
