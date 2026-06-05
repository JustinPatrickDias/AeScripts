// Mark Used Stringout Ranges
// In the outer comp, select all layer instances of a stringout precomp,
// then run this script. Null markers will be added inside the source precomp
// at the source-time ranges that were actually visible in the outer comp.
//
// Math:
//   sourceTime = (outerTime - layer.startTime) * 100 / layer.stretch
//
//   srcIn  = (layer.inPoint  - layer.startTime) * 100 / stretch
//   srcOut = (layer.outPoint - layer.startTime) * 100 / stretch
//
// This accounts for: layer trimming (inPoint/outPoint), source offset (startTime),
// and time stretch (including reverse via negative stretch).
// NOTE: time-remapped layers are not supported — those need keyframe-by-keyframe analysis.

{
    app.beginUndoGroup("Mark Used Stringout Ranges");

    var outerComp = app.project.activeItem;
    if (!(outerComp instanceof CompItem)) {
        alert("Open the outer composition first.");
    } else {
        var sel = outerComp.selectedLayers;
        if (sel.length === 0) {
            alert("Select one or more layers in the outer composition.");
        } else {
            // Find the first selected layer with a CompItem source — that's the target precomp.
            // Any other selected layers that don't reference the same source are skipped.
            var targetComp = null;
            for (var i = 0; i < sel.length; i++) {
                if (sel[i].source instanceof CompItem) {
                    targetComp = sel[i].source;
                    break;
                }
            }

            if (!targetComp) {
                alert("None of the selected layers reference a precomp.");
            } else {
                var matched   = 0;
                var skipped   = 0;
                var fr        = targetComp.frameRate;
                var srcDur    = targetComp.duration;

                for (var i = 0; i < sel.length; i++) {
                    var layer = sel[i];
                    if (layer.source !== targetComp) { skipped++; continue; }

                    if (layer.timeRemapEnabled) {
                        skipped++;
                        continue;
                    }

                    var stretch = layer.stretch || 100;

                    var srcIn  = (layer.inPoint  - layer.startTime) * 100 / stretch;
                    var srcOut = (layer.outPoint - layer.startTime) * 100 / stretch;

                    // Reverse stretch produces flipped range — normalize
                    if (srcIn > srcOut) {
                        var tmp = srcIn; srcIn = srcOut; srcOut = tmp;
                    }

                    // Clamp to source duration
                    if (srcIn  < 0)      srcIn  = 0;
                    if (srcOut > srcDur) srcOut = srcDur;
                    if (srcOut <= srcIn) { skipped++; continue; }

                    var nullLayer = targetComp.layers.addNull();
                    nullLayer.startTime = 0;
                    // Set outPoint first to safely shrink the default span before trimming inPoint
                    nullLayer.outPoint  = srcOut;
                    nullLayer.inPoint   = srcIn;

                    var inFrame  = Math.round(srcIn  * fr);
                    var outFrame = Math.round(srcOut * fr);
                    nullLayer.name = "used [" + inFrame + "-" + outFrame + "] from " + layer.name;

                    matched++;
                }

                var msg = "Created " + matched + " null marker(s) in '" + targetComp.name + "'.";
                if (skipped > 0) msg += "\nSkipped " + skipped + " layer(s) (different source or time-remapped).";
                alert(msg);
            }
        }
    }

    app.endUndoGroup();
}