// Style Frame Kickout
// Run with the working comp active. For every comp marker, creates a half-resolution
// kickout comp that nests the working comp at 50% scale. The new comp matches the
// source's full duration, and its work area is set to the marker's in/out range.
// New comps are named with _fr## inserted before the _v### suffix.
// Each new comp is also added to the render queue as a TIFF sequence.

{
    app.beginUndoGroup("Style Frame Kickout");

    var src = app.project.activeItem;
    if (!(src instanceof CompItem)) {
        alert("Open the working composition first.");
    } else {
        var mp         = src.markerProperty;
        var numMarkers = mp.numKeys;

        if (numMarkers === 0) {
            alert("The active composition has no markers.");
        } else {
            // Collect markers and sort by time
            var markers = [];
            for (var i = 1; i <= numMarkers; i++) {
                markers.push({
                    time:     mp.keyTime(i),
                    duration: mp.keyValue(i).duration || 0
                });
            }
            markers.sort(function(a, b) { return a.time - b.time; });

            // Insert _fr## before the _v### suffix. Falls back to appending if no version is found.
            function buildName(srcName, frameIdx) {
                var pad = (frameIdx < 10 ? "0" : "") + frameIdx;
                var fr  = "_frm" + pad;
                var m   = srcName.match(/^(.*)(_v\d+)$/i);
                if (m) return m[1] + fr + m[2];
                return srcName + fr;
            }

            // Determine output folder for TIFFs: project folder if saved, otherwise desktop
            var projFile = app.project.file;
            var outBase  = (projFile ? projFile.parent.fsName : Folder.desktop.fsName);

            function queueAsTiff(comp, fileBase) {
                var rqItem = app.project.renderQueue.items.add(comp);
                var om     = rqItem.outputModule(1);

                // Try TIFF template names in order — exact name varies by AE version/locale
                var templates = ["TIFF Sequence with Alpha", "TIFF Sequence"];
                for (var t = 0; t < templates.length; t++) {
                    try { om.applyTemplate(templates[t]); break; } catch (e) {}
                }

                try { om.file = new File(fileBase + "/" + comp.name + "_[####].tif"); } catch (e) {}
            }

            var newWidth     = Math.round(src.width  / 2);
            var newHeight    = Math.round(src.height / 2);
            var srcDur       = src.duration;
            var oneFrame     = 1 / src.frameRate;
            var createdCount = 0;

            for (var i = 0; i < markers.length; i++) {
                var marker = markers[i];
                var workDur = marker.duration > 0 ? marker.duration : oneFrame;

                // Cap work area to remaining source from marker time
                if (marker.time + workDur > srcDur) workDur = srcDur - marker.time;
                if (workDur <= 0) continue;

                var newName = buildName(src.name, i + 1);

                var newComp = app.project.items.addComp(
                    newName,
                    newWidth,
                    newHeight,
                    src.pixelAspect,
                    srcDur,
                    src.frameRate
                );
                newComp.parentFolder = src.parentFolder;

                // Nest the source comp and scale to 50%
                var layer = newComp.layers.add(src);
                layer.property("ADBE Transform Group").property("ADBE Scale").setValue([50, 50]);

                // Set work area to the marker's in/out range
                newComp.workAreaStart    = marker.time;
                newComp.workAreaDuration = workDur;

                queueAsTiff(newComp, outBase);

                createdCount++;
            }

            alert("Created " + createdCount + " style frame comp(s).");
        }
    }

    app.endUndoGroup();
}
