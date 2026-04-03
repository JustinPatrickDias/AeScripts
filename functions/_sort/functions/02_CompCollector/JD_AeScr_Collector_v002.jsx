(function collectCompsPanel(thisObj) {

    function buildUI(thisObj) {
        var panel =
            (thisObj instanceof Panel)
                ? thisObj
                : new Window("palette", "Collect Comps → _reduce", undefined, { resizeable: true });

        panel.orientation = "column";
        panel.alignChildren = ["fill", "top"];

        // -----------------------------
        // UI Elements
        // -----------------------------
        panel.add("statictext", undefined, "Paste comp names (one per line):");

        var input = panel.add("edittext", undefined, "", {
            multiline: true,
            scrolling: true
        });
        input.minimumSize.height = 200;

        var collectBtn = panel.add("button", undefined, "Collect to _reduce");

        // -----------------------------
        // Button Logic
        // -----------------------------
        collectBtn.onClick = function () {
            if (!app.project) {
                alert("No project is open.");
                return;
            }

            if (!input.text || input.text === "") {
                alert("Please paste at least one comp name.");
                return;
            }

            app.beginUndoGroup("Collect Comps to _reduce");

            // Parse comp names
            var lines = input.text.split(/\r?\n/);
            var compNames = [];

            for (var i = 0; i < lines.length; i++) {
                var name = lines[i].replace(/^\s+|\s+$/g, "");
                if (name !== "") {
                    compNames.push(name);
                }
            }

            if (compNames.length === 0) {
                alert("No valid comp names found.");
                app.endUndoGroup();
                return;
            }

            // Find matching comps
            var foundComps = [];

            for (var i = 1; i <= app.project.numItems; i++) {
                var item = app.project.item(i);
                if (item instanceof CompItem) {
                    for (var j = 0; j < compNames.length; j++) {
                        if (item.name === compNames[j]) {
                            foundComps.push(item);
                            break;
                        }
                    }
                }
            }

            if (foundComps.length === 0) {
                alert("No matching comps found.");
                app.endUndoGroup();
                return;
            }

            // Create _reduce comp
            var baseComp = foundComps[0];

            var reduceComp = app.project.items.addComp(
                "_reduce",
                baseComp.width,
                baseComp.height,
                baseComp.pixelAspect,
                baseComp.duration,
                baseComp.frameRate
            );

            // Add comps sequentially
            var currentTime = 0;

            for (var i = 0; i < foundComps.length; i++) {
                var layer = reduceComp.layers.add(foundComps[i]);
                layer.startTime = currentTime;
                currentTime += foundComps[i].duration;
            }

            alert("Added " + foundComps.length + " comps to '_reduce'.");

            app.endUndoGroup();
        };

        // -----------------------------
        // Resize behavior
        // -----------------------------
        panel.layout.layout(true);
        panel.onResizing = panel.onResize = function () {
            this.layout.resize();
        };

        return panel;
    }

    var panel = buildUI(thisObj);
    if (panel instanceof Window) {
        panel.center();
        panel.show();
    }

})(this);
