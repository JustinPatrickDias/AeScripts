// SwapRendersWithComps.jsx
// For each selected layer in the active comp, finds a CompItem in the project
// whose name matches the layer's source name (ignoring file extension) and
// replaces the layer's source with that comp.

(function swapRendersWithComps()
    {
        // Is a comp open?
        var comp = app.project.activeItem;
        if (!comp || !(comp instanceof CompItem))
        {
            alert("No active composition. Open a comp and select one or more layers.");
            return;
        }

        var selected = comp.selectedLayers;

        if (!selected || selected.length === 0)
        {
            alert("No layers selected. Select one or more layers in the comp.");
            return;
        }

        // Build a lookup of all CompItems in the project keyed by name
        var compsByName = {};
        var allItems = app.project.items;
        for (var i = 1; i <= allItems.length; i++)
        {
            var item = allItems[i];
            if (item instanceof CompItem)
            {
                compsByName[item.name] = item;
            }
        }

        function stripExtension(name)
        {
            var dot = name.lastIndexOf(".");
            if (dot <= 0)
            {
                return name;
            }
            return name.substring(0, dot);
        }

        function isStillImageSource(source)
        {
            if (!(source instanceof FootageItem))
            {
                return false;
            }
            if (source.mainSource && source.mainSource.isStill === true)
            {
                return true;
            }
            // Fallback: footage with no real duration is effectively a still
            if (source.duration <= source.frameDuration + 0.0001)
            {
                return true;
            }
            return false;
        }

        function freezeFrameTimeForComp(targetComp)
        {
            // If the matching comp's work area is exactly one frame, use that frame.
            // Otherwise freeze on the first frame of the precomp.
            var oneFrame = targetComp.frameDuration;
            if (Math.abs(targetComp.workAreaDuration - oneFrame) < oneFrame / 2)
            {
                return targetComp.workAreaStart;
            }
            return 0;
        }

        function freezeLayerOverRange(layer, freezeTime, atInTime, atOutTime)
        {
            layer.timeRemapEnabled = true;
            var tr = layer.property("ADBE Time Remapping");
            while (tr.numKeys > 0)
            {
                tr.removeKey(1);
            }
            // Two hold keyframes at the original in/out keep the freeze across the whole visible range
            tr.setValueAtTime(atInTime, freezeTime);
            tr.setValueAtTime(atOutTime, freezeTime);
            tr.setInterpolationTypeAtKey(1, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
            tr.setInterpolationTypeAtKey(2, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
        }

        app.beginUndoGroup("Swap Renders With Comps");

        var swapped = 0;
        var skipped = [];

        for (var j = 0; j < selected.length; j++)
        {
            var layer = selected[j];

            if (!(layer instanceof AVLayer) || !layer.source)
            {
                skipped.push(layer.name + " (not a footage/comp layer)");
                continue;
            }

            var sourceName = layer.source.name;
            var baseName = stripExtension(sourceName);

            var matchComp = compsByName[baseName];

            // If the source itself is a comp, also try matching its name as-is
            if (!matchComp && layer.source instanceof CompItem)
            {
                matchComp = compsByName[sourceName];
            }

            if (!matchComp)
            {
                skipped.push(layer.name + " (no comp named \"" + baseName + "\")");
                continue;
            }

            if (matchComp === layer.source)
            {
                skipped.push(layer.name + " (already using comp \"" + baseName + "\")");
                continue;
            }

            // Preserve the layer's timing in the outer comp across the swap
            var origInPoint = layer.inPoint;
            var origOutPoint = layer.outPoint;
            var origStartTime = layer.startTime;
            var wasStill = isStillImageSource(layer.source);

            layer.replaceSource(matchComp, true);

            // Restore startTime first so source-time math is aligned before placing keys
            layer.startTime = origStartTime;

            if (wasStill)
            {
                // Time remap lets the layer extend past the new source's duration,
                // and the hold keys pin a single frame of the precomp across the visible range
                freezeLayerOverRange(layer, freezeFrameTimeForComp(matchComp), origInPoint, origOutPoint);
            }

            // Restore in/out (time remap is on for stills, so outPoint can exceed source duration)
            layer.inPoint = origInPoint;
            layer.outPoint = origOutPoint;

            swapped++;
        }

        app.endUndoGroup();

        var msg = "Swapped " + swapped + " layer(s).";
        if (skipped.length > 0)
        {
            msg += "\n\nSkipped " + skipped.length + ":\n- " + skipped.join("\n- ");
        }
        alert(msg);

    }
)();
