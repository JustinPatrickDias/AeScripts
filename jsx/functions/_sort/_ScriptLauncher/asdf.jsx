(function () {
    app.beginUndoGroup("Organize Selected Assets Into Folders");

    var proj = app.project;
    if (!proj) {
        alert("No project open.");
        return;
    }

    var selection = proj.selection;
    if (!selection || selection.length === 0) {
        alert("Please select assets in the Project panel.");
        return;
    }

    for (var i = 0; i < selection.length; i++) {
        var item = selection[i];

        // Skip folders themselves
        if (item instanceof FolderItem) {
            continue;
        }

        var folderName = item.name;

        // Check if a folder with this name already exists
        var targetFolder = null;
        for (var j = 1; j <= proj.numItems; j++) {
            var projItem = proj.item(j);
            if (projItem instanceof FolderItem && projItem.name === folderName) {
                targetFolder = projItem;
                break;
            }
        }

        // Create folder if it doesn't exist
        if (!targetFolder) {
            targetFolder = proj.items.addFolder(folderName);
        }

        // Move item into folder
        item.parentFolder = targetFolder;
    }

    app.endUndoGroup();
})();
