{
    app.beginUndoGroup("Render Pass QC");

    var sel = app.project.selection;

    if (sel.length < 2) {
        alert("Select at least 2 render passes in the Project panel.");
    } else {
        // Group selected items by base name (the name with suffix & extension stripped)
        // Check _txtls BEFORE _txt since _txt is a substring of _txtls
        var groups     = {};   // baseName -> { main, txt, txtls }
        var groupOrder = [];   // preserve first-seen order

        for (var i = 0; i < sel.length; i++) {
            var item = sel[i];
            if (!(item instanceof FootageItem) && !(item instanceof CompItem)) continue;

            var nameNoExt = item.name.replace(/\.[^.]+$/, "");
            var passType, baseName;

            if (/_txtls$/i.test(nameNoExt)) {
                passType = "txtls";
                baseName = nameNoExt.replace(/_txtls$/i, "");
            } else if (/_txt$/i.test(nameNoExt)) {
                passType = "txt";
                baseName = nameNoExt.replace(/_txt$/i, "");
            } else {
                passType = "main";
                baseName = nameNoExt;
            }

            if (!groups[baseName]) {
                groups[baseName] = { main: null, txt: null, txtls: null };
                groupOrder.push(baseName);
            }
            groups[baseName][passType] = item;
        }

        var createdCount = 0;
        var lastComp    = null;
        var missingMain = [];

        for (var g = 0; g < groupOrder.length; g++) {
            var base = groupOrder[g];
            var grp  = groups[base];

            if (!grp.main) {
                missingMain.push(base);
                continue;
            }

            var ref     = grp.main;
            var newComp = app.project.items.addComp(
                base + "_qc",
                ref.width,
                ref.height,
                ref.pixelAspect,
                ref.duration,
                ref.frameRate
            );
            newComp.parentFolder = ref.parentFolder;

            // layers.add() inserts at index 1 (top), so add bottom-up:
            //   bottom: _txtls, middle: _txt, top: main render
            if (grp.txtls) newComp.layers.add(grp.txtls);
            if (grp.txt)   newComp.layers.add(grp.txt);
            newComp.layers.add(grp.main);

            // Top layer (main render) → Difference
            newComp.layer(1).blendingMode = BlendingMode.DIFFERENCE;

            createdCount++;
            lastComp = newComp;
        }

        // Open viewer only if exactly one comp was created
        if (createdCount === 1 && lastComp) lastComp.openInViewer();

        if (missingMain.length > 0) {
            alert("Created " + createdCount + " QC comp(s).\n\nMissing main render for: " + missingMain.join(", "));
        }
    }

    app.endUndoGroup();
}
