{
    function collectSolids() {
        app.beginUndoGroup("Collect Solids");

        var project = app.project;
        var rootFolder = project.rootFolder;

        // Get or create the "solids" folder
        function getOrCreateFolder(name, parentFolder) {
            for (var i = 1; i <= parentFolder.numItems; i++) {
                var item = parentFolder.item(i);
                if (item instanceof FolderItem && item.name === name) {
                    return item;
                }
            }
            return parentFolder.items.addFolder(name);
        }

        var solidsFolder = getOrCreateFolder("solids", rootFolder);
        solidsFolder.label = 0; // 0 = None

        // Collect all solids and move them to the solids folder
        var solids = [];
        for (var i = project.numItems; i >= 1; i--) {
            var item = project.item(i);
            if (item instanceof FootageItem && item.mainSource instanceof SolidSource) {
                solids.push(item);
            }
        }
        for (var j = 0; j < solids.length; j++) {
            solids[j].parentFolder = solidsFolder;
            solids[j].label = 1; // 1 = Red
        }

        // Set the solids folder as the default destination for new solids by saving
        // the folder name to AE's preferences. AE uses this name to find or create
        // the solids folder when the user creates a new solid.
        app.preferences.savePrefAsString(
            "Template Projects",
            "New Project Solids Folder",
            solidsFolder.name,
            PREFType.PREF_Type_MACHINE_INDEPENDENT
        );
        app.preferences.saveToDisk();
        app.preferences.reload();

        // Delete empty folders, looping until no more are found.
        // Each pass may expose newly empty parent folders, so we repeat until clean.
        var removed;
        do {
            removed = false;
            for (var i = project.numItems; i >= 1; i--) {
                var item = project.item(i);
                if (item instanceof FolderItem && item.numItems === 0 && item !== rootFolder) {
                    item.remove();
                    removed = true;
                }
            }
        } while (removed);

        app.endUndoGroup();
    }

    collectSolids();
}
