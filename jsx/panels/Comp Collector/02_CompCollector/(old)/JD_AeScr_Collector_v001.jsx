(function () {
    if (!app.project) {
        alert("No project is open.");
        return;
    }

    app.beginUndoGroup("Collect Comps to _reduce");

    // -----------------------------
    // UI
    // -----------------------------
    var win = new Window("dialog", "Collect Comps");
    win.orientation = "column";
    win.alignChildren = ["fill", "top"];

    win.add("statictext", undefined, "Paste comp names (one per line):");

    var input = win.add("edittext", undefined, "", {
        multiline: true,
        scrolling: true
    });
    input.preferredSize = [400, 300];

    var btnGroup = win.add("group");
    btnGroup.alignment = "right";

    var okBtn = btnGroup.add("button", undefined, "OK");
    var cancelBtn = btnGroup.add("button", undefined, "Cancel");

    cancelBtn.onClick = function () {
        win.close();
    };

    okBtn.onClick = function () {
        if (!input.text || input.text === "") {
            alert("No comp names provided.");
            return;
        }
        win.close();

        // -----------------------------
        // Parse comp names
        // -----------------------------
        var names = input.text.split(/\r?\n/);
        var compNames = [];

        for (var i = 0; i < names.length; i++) {
            var name = names[i].replace(/^\s+|\s+$/g, "");
            if (name !== "") {
                compNames.push(name);
            }
        }

        if (compNames.length === 0) {
            alert("No valid comp names found.");
            return;
        }

        // -----------------------------
        // Find matching comps
        // -----------------------------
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
            return;
        }

        // -----------------------------
        // Create _reduce comp
        // -----------------------------
        var baseComp = foundComps[0];

        var reduceComp = app.project.items.addComp(
            "_reduce",
            baseComp.width,
            baseComp.height,
            baseComp.pixelAspect,
            baseComp.duration,
            baseComp.frameRate
        );

        // -----------------------------
        // Add comps as layers
        // -----------------------------
        var currentTime = 0;

        for (var i = 0; i < foundComps.length; i++) {
            var layer = reduceComp.layers.add(foundComps[i]);
            layer.startTime = currentTime;
            currentTime += foundComps[i].duration;
        }

        alert("Added " + foundComps.length + " comps to '_reduce'.");
    };

    win.center();
    win.show();

    app.endUndoGroup();
})();
