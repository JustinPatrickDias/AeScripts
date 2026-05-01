// parentToNewShapeLayer.jsx
// Creates a new empty "CTRL" shape layer at the comp center and parents
// selected layers to it, with the following rules:
//
//  • If a selected layer is already parented to another SELECTED layer → leave it.
//  • If a selected layer is parented to a NON-selected layer → re-parent to CTRL.
//  • If ALL selected layers are 3D → make CTRL 3D.
//  • If SOME are 3D and some are 2D → create two layers:
//      "CTRL_3D"  (3D layer) ← all 3D selected layers parent to this
//      "CTRL"     (2D layer) ← all 2D selected layers AND "CTRL_3D" parent to this

(function () {

    var comp = app.project.activeItem;

    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open and activate a composition first.");
        return;
    }

    var selectedLayers = comp.selectedLayers;

    if (selectedLayers.length === 0) {
        alert("No layers are selected. Please select at least one layer.");
        return;
    }

    app.beginUndoGroup("Parent Layers to CTRL");

    var compW = comp.width;
    var compH = comp.height;

    // ── 1. Snapshot selected layer indices + 3D state BEFORE adding new layers ──
    // Adding layers shifts indices, so we capture everything up front.
    var snapshot = [];
    var has3D = false;
    var has2D = false;

    for (var i = 0; i < selectedLayers.length; i++) {
        var l = selectedLayers[i];
        var is3D = l.threeDLayer;
        if (is3D) { has3D = true; } else { has2D = true; }

        var parentIndex = (l.parent !== null) ? l.parent.index : null;
        snapshot.push({
            layer:       l,
            is3D:        is3D,
            parentIndex: parentIndex
        });
    }

    // Build selected-index lookup from snapshot (indices still valid at this point)
    var selectedIndexMap = {};
    var topSelectedLayer = snapshot[0].layer;
    for (var s = 0; s < snapshot.length; s++) {
        selectedIndexMap[snapshot[s].layer.index] = true;
        if (snapshot[s].layer.index < topSelectedLayer.index) {
            topSelectedLayer = snapshot[s].layer;
        }
    }

    // ── 2. Create CTRL layer(s) ────────────────────────────────────────────────

    var ctrlLayer   = null;   // main / only CTRL layer
    var ctrl3DLayer = null;   // only created in mixed 2D+3D scenario

    function makeCtrl(name, make3D) {
        var sl = comp.layers.addShape();
        sl.name = name;
        sl.property("Transform").property("Position").setValue([compW / 2, compH / 2]);
        if (make3D) { sl.threeDLayer = true; }
        return sl;
    }

    if (has3D && has2D) {
        // Mixed: create both layers, position just above topmost selected layer
        ctrl3DLayer = makeCtrl("CTRL_3D", true);
        ctrlLayer   = makeCtrl("CTRL",    false);
        // Place CTRL just above the topmost selected layer, CTRL_3D just below CTRL
        ctrlLayer.moveBefore(topSelectedLayer);
        ctrl3DLayer.moveAfter(ctrlLayer);
    } else {
        // All same dimensionality — one CTRL layer, 3D only if all are 3D
        ctrlLayer = makeCtrl("CTRL", has3D);
        ctrlLayer.moveBefore(topSelectedLayer);
    }

    // ── 3. Parent each snapshotted layer ──────────────────────────────────────
    for (var j = 0; j < snapshot.length; j++) {
        var entry       = snapshot[j];
        var layer       = entry.layer;
        var parentIndex = entry.parentIndex;

        var shouldReparent = false;

        if (parentIndex === null) {
            // No existing parent → assign CTRL
            shouldReparent = true;
        } else if (selectedIndexMap[parentIndex] === true) {
            // Parent is also selected → preserve internal hierarchy
            shouldReparent = false;
        } else {
            // Parent is a non-selected layer → re-parent to CTRL
            shouldReparent = true;
        }

        if (!shouldReparent) continue;

        if (ctrl3DLayer !== null) {
            // Mixed mode: route by dimensionality
            layer.parent = entry.is3D ? ctrl3DLayer : ctrlLayer;
        } else {
            layer.parent = ctrlLayer;
        }
    }

    // ── 4. In mixed mode, parent CTRL_3D to CTRL ──────────────────────────────
    if (ctrl3DLayer !== null) {
        ctrl3DLayer.parent = ctrlLayer;
    }

    app.endUndoGroup();

})();