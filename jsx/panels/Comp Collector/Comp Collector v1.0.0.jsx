// Comp Collector
// Dockable ScriptUI panel. Reads comp names from a text input, finds them in
// the project, and drops them sequentially into a "_reduce" comp.
// Install in After Effects > Scripts > ScriptUI Panels to make it dockable
// (open via the Window menu). Run from File > Scripts to open as a floating palette.

(function collectCompsPanel(thisObj)
{
    function buildUI(thisObj)
    {
        var panel = (thisObj instanceof Panel)
            ? thisObj
            : new Window("palette", "Collect Comps → _reduce", undefined, { resizeable: true });

        panel.orientation = "column";
        panel.alignChildren = ["fill", "top"];

        // UI
        panel.add("statictext", undefined, "Paste comp names (one per line):");

        var input = panel.add("edittext", undefined, "", {
            multiline: true,
            scrolling: true
        });
        input.minimumSize.height = 200;

        var collectBtn = panel.add("button", undefined, "Collect to _reduce");

        // Collect Click
        collectBtn.onClick = function ()
        {
            if (!app.project)
            {
                alert("Error: No project is open.");
                return;
            }

            if (!input.text || input.text === "")
            {
                alert("Error: Please paste at least one comp name.");
                return;
            }

            // Parse comp names from the input box
            var lines = input.text.split(/\r?\n/);
            var compNames = [];
            for (var i = 0; i < lines.length; i++)
            {
                var name = lines[i].replace(/^\s+|\s+$/g, "");
                if (name !== "")
                {
                    compNames.push(name);
                }
            }

            if (compNames.length === 0)
            {
                alert("Error: No valid comp names found.");
                return;
            }

            // Build a name -> CompItem lookup once, then resolve names in user-typed order
            var nameToComp = {};
            for (var k = 1; k <= app.project.numItems; k++)
            {
                var item = app.project.item(k);
                if (item instanceof CompItem)
                {
                    nameToComp[item.name] = item;
                }
            }

            var foundComps = [];
            var missing = [];
            for (var n = 0; n < compNames.length; n++)
            {
                if (nameToComp[compNames[n]])
                {
                    foundComps.push(nameToComp[compNames[n]]);
                }
                else
                {
                    missing.push(compNames[n]);
                }
            }

            if (foundComps.length === 0)
            {
                alert("No matching comps found.");
                return;
            }

            // Sort alphabetically (case-insensitive) so they sequence in that order
            foundComps.sort(function (a, b)
            {
                var an = a.name.toLowerCase();
                var bn = b.name.toLowerCase();
                return an < bn ? -1 : (an > bn ? 1 : 0);
            });

            app.beginUndoGroup("Collect Comps to _reduce");

            // Compute the _reduce comp's specs from the selection
            //  width / height : max of each dimension across all comps
            //  frameRate      : max frame rate (so faster comps don't get re-conformed down)
            //  duration       : sum of each comp's work-area duration
            var maxWidth = 0;
            var maxHeight = 0;
            var maxFrameRate = 0;
            var totalDuration = 0;
            for (var c = 0; c < foundComps.length; c++)
            {
                var fc = foundComps[c];
                if (fc.width > maxWidth) maxWidth = fc.width;
                if (fc.height > maxHeight) maxHeight = fc.height;
                if (fc.frameRate > maxFrameRate) maxFrameRate = fc.frameRate;
                totalDuration += fc.workAreaDuration;
            }

            var reduceComp = app.project.items.addComp(
                "_reduce",
                maxWidth,
                maxHeight,
                foundComps[0].pixelAspect,
                totalDuration,
                maxFrameRate
            );

            // Sequence the comps, trimming each layer to its source comp's work area.
            // moveToEnd() after each add keeps the layer stack top-down alphabetical
            // (AE's layers.add otherwise places each new layer at index 1 / top).
            var currentTime = 0;
            for (var i = 0; i < foundComps.length; i++)
            {
                var srcComp = foundComps[i];
                var layer = reduceComp.layers.add(srcComp);

                var waStart = srcComp.workAreaStart;
                var waDur = srcComp.workAreaDuration;

                // Slide the source so its work-area start lands at currentTime in _reduce,
                // then clamp the visible range to the work area
                layer.startTime = currentTime - waStart;
                layer.inPoint = currentTime;
                layer.outPoint = currentTime + waDur;

                layer.moveToEnd();

                currentTime += waDur;
            }

            app.endUndoGroup();

            var msg = "Added " + foundComps.length + " comp" + (foundComps.length > 1 ? "s" : "") + " to '_reduce'.";
            if (missing.length > 0)
            {
                msg += "\n\nNot found:\n- " + missing.join("\n- ");
            }
            alert(msg);
        };

        // Resize
        panel.layout.layout(true);
        panel.onResizing = panel.onResize = function ()
        {
            this.layout.resize();
        };

        return panel;
    }

    var panel = buildUI(thisObj);
    if (panel instanceof Window)
    {
        panel.center();
        panel.show();
    }
})(this);
