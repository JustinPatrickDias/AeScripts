{
    function consolidateResources() {
        app.beginUndoGroup("Consolidate Resources");

        var project    = app.project;
        var rootFolder = project.rootFolder;

        function getOrCreateFolder(name, parent) {
            for (var i = 1; i <= parent.numItems; i++) {
                var it = parent.item(i);
                if (it instanceof FolderItem && it.name === name) return it;
            }
            return parent.items.addFolder(name);
        }

        // Recursively moves all contents of src into dest.
        // Subfolders with the same name are merged rather than duplicated.
        function mergeFolders(src, dest) {
            for (var i = src.numItems; i >= 1; i--) {
                var it = src.item(i);
                if (it instanceof FolderItem) {
                    var destSub = getOrCreateFolder(it.name, dest);
                    mergeFolders(it, destSub);
                } else {
                    it.parentFolder = dest;
                }
            }
        }

        function deleteEmptyFolders() {
            var removed;
            do {
                removed = false;
                for (var i = project.numItems; i >= 1; i--) {
                    var it = project.item(i);
                    if (it instanceof FolderItem && it.numItems === 0 && it !== rootFolder) {
                        it.remove();
                        removed = true;
                    }
                }
            } while (removed);
        }

        // Create (or find existing) root-level resources folder
        var rootResources = getOrCreateFolder("resources", rootFolder);

        // Collect all other folders named "resources" anywhere in the project
        var toMerge = [];
        for (var i = 1; i <= project.numItems; i++) {
            var it = project.item(i);
            if (it instanceof FolderItem &&
                it.name.toLowerCase() === "resources" &&
                it !== rootResources) {
                toMerge.push(it);
            }
        }

        // Merge each one into the root resources folder
        for (var j = 0; j < toMerge.length; j++) {
            mergeFolders(toMerge[j], rootResources);
        }

        deleteEmptyFolders();

        app.endUndoGroup();
    }

    consolidateResources();
}
