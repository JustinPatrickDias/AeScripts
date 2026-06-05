{
    app.beginUndoGroup("Asset to Folder");

    var sel = app.project.selection;

    if (!sel || sel.length === 0) {
        alert("Select one or more items in the Project panel.");
    } else {

        // Get an existing folder by name (same parent) or create one
        function getOrCreateFolder(name, parent) {
            for (var i = 1; i <= parent.numItems; i++) {
                var it = parent.item(i);
                if (it instanceof FolderItem && it.name === name) return it;
            }
            return parent.items.addFolder(name);
        }

        // Strip extension, then strip AE's bracket frame-range notation
        function cleanSequenceName(rawName) {
            // 1. strip extension
            var n = rawName.replace(/\.[^.\\\/]+$/, "");

            // 2. strip AE bracket frame ranges like "_[0001-0100]" or " [0001-0100]"
            n = n.replace(/[ ._-]?\[[0-9]+-[0-9]+\]$/, "");

            return n;
        }

        var movedCount = 0;
        for (var i = 0; i < sel.length; i++) {
            var item = sel[i];
            if (!(item instanceof FootageItem)) continue;
            if (item.mainSource instanceof SolidSource) continue;

            var folderName = cleanSequenceName(item.name);
            if (folderName === "") continue;

            var folder = getOrCreateFolder(folderName, item.parentFolder);
            item.parentFolder = folder;
            movedCount++;
        }

        if (movedCount === 0) {
            alert("No footage items were moved.");
        }
    }

    app.endUndoGroup();
}
