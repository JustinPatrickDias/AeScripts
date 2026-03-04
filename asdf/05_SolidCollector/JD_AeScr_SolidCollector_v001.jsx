{
    function organizeSolids() {
        var proj = app.project;
        if (!proj) return;

        var targetFolder = null;
        var solidsMovedCount = 0;
        var targetFolderName = "Solids";

        // 1. First, try to get the officially designated Solids Folder
        try {
            if (proj.solidsFolder) {
                targetFolder = proj.solidsFolder;
            }
        } catch (e) {
            // Ignore if this property access fails (rare, but possible in very old versions)
        }

        // 2. If no official folder is set, look for an existing folder named "Solids"
        if (!targetFolder) {
            for (var i = 1; i <= proj.numItems; i++) {
                var item = proj.item(i);
                // Check if it is a folder and matches name (case-insensitive)
                if (item instanceof FolderItem && item.name.toLowerCase() === targetFolderName.toLowerCase()) {
                    targetFolder = item;
                    break;
                }
            }
        }

        // 3. If still no folder, create one
        if (!targetFolder) {
            targetFolder = proj.items.addFolder(targetFolderName);
        }

        // 4. ESSENTIAL: Set this folder as the official Solids Folder
        // This ensures the "Right Click > Solids Folder" option checks this box
        try {
            proj.solidsFolder = targetFolder;
        } catch (e) {
            // If we can't set the property, we continue anyway, as moving the items is the priority
        }

        // 5. Collect all solids
        var itemsToMove = [];
        for (var i = 1; i <= proj.numItems; i++) {
            var curItem = proj.item(i);

            // Validate it is a footage item with a solid source
            // Note: This includes Nulls and Adjustment Layers as they are technically solids
            if (curItem instanceof FootageItem && curItem.mainSource instanceof SolidSource) {
                // Check if it is already in the correct folder to avoid unnecessary moves
                if (curItem.parentFolder !== targetFolder) {
                    itemsToMove.push(curItem);
                }
            }
        }

        // 6. Move them
        for (var k = 0; k < itemsToMove.length; k++) {
            itemsToMove[k].parentFolder = targetFolder;
            solidsMovedCount++;
        }

        // 7. Report results
        if (solidsMovedCount > 0) {
            alert("Success: Moved " + solidsMovedCount + " solids to '" + targetFolder.name + "'.");
        } else {
            alert("Solids are already organized in '" + targetFolder.name + "'.");
        }
    }

    // Wrap in Undo Group and Try/Catch for safety
    app.beginUndoGroup("Organize Solids");
    try {
        organizeSolids();
    } catch (err) {
        alert("Script Error: " + err.toString());
    } finally {
        app.endUndoGroup();
    }
}