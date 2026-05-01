// SplitLayerByMasks.jsx
// Splits a selected layer into multiple layers, one per mask.
// Usage: Select a single layer with masks, then run this script.

(function splitLayerByMasks() {

    // ── Preflight checks ──────────────────────────────────────────────────────

    if (!app.project) {
        alert("No project is open.");
        return;
    }

    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) {
        alert("Please open and activate a composition first.");
        return;
    }

    if (comp.selectedLayers.length !== 1) {
        alert("Please select exactly one layer.");
        return;
    }

    var srcLayer = comp.selectedLayers[0];
    var masks = srcLayer.mask;

    if (masks.numProperties < 2) {
        alert("The selected layer needs at least 2 masks to split.");
        return;
    }

    // ── Begin undo group ──────────────────────────────────────────────────────

    app.beginUndoGroup("Split Layer By Masks");

    try {
        var numMasks = masks.numProperties;
        var newLayers = [];

        // Duplicate the source layer once per mask (duplicates land above source)
        for (var i = 0; i < numMasks; i++) {
            var dupe = srcLayer.duplicate();
            newLayers.push(dupe);
        }

        // newLayers[0] is the topmost duplicate.
        // We'll assign mask index (i+1) to newLayers[i] and delete all others.
        // Mask indices on the ORIGINAL layer are 1-based and stable during
        // deletion as long as we delete from the highest index downward.

        for (var i = 0; i < newLayers.length; i++) {
            var targetLayer = newLayers[i];
            var keepMaskIndex = i + 1; // 1-based index of the mask to keep

            // Rename layer to reflect which mask it carries
            var maskName = srcLayer.mask.property(keepMaskIndex).name;
            targetLayer.name = srcLayer.name + " – " + maskName;

            // Remove all masks EXCEPT the one we want to keep.
            // Delete from the highest index down to avoid index shifting issues.
            var layerMasks = targetLayer.mask;
            for (var m = layerMasks.numProperties; m >= 1; m--) {
                if (m !== keepMaskIndex) {
                    layerMasks.property(m).remove();
                }
            }
        }

        // Stack the new layers just above where the source layer was
        for (var i = newLayers.length - 1; i >= 0; i--) {
            newLayers[i].moveAfter(srcLayer);
        }

        // Delete the original source layer
        srcLayer.remove();

    } catch (e) {
        alert("Error: " + e.toString());
    }

    app.endUndoGroup();

})();