{
    function collectAssets() {
        app.beginUndoGroup("Collect Assets");

        var project = app.project;
        var rootFolder = project.rootFolder;

        // Get an existing folder by name or create a new one
        function getOrCreateFolder(name, parentFolder) {
            for (var i = 1; i <= parentFolder.numItems; i++) {
                var item = parentFolder.item(i);
                if (item instanceof FolderItem && item.name === name) {
                    return item;
                }
            }
            return parentFolder.items.addFolder(name);
        }

        // Returns true if item lives anywhere inside ancestor (at any depth)
        function isDescendantOf(item, ancestor) {
            var parent = item.parentFolder;
            while (parent && parent !== rootFolder) {
                if (parent === ancestor) return true;
                parent = parent.parentFolder;
            }
            return false;
        }

        var elementsFolder = getOrCreateFolder("elements", rootFolder);
        var imagesFolder   = getOrCreateFolder("images",   elementsFolder);
        var footageFolder  = getOrCreateFolder("footage",  elementsFolder);
        var audioFolder    = getOrCreateFolder("audio",    elementsFolder);
        var vectorFolder   = getOrCreateFolder("vector",   elementsFolder);

        // Map category folder names to their target folders inside elements
        var categoryTargets = {
            "images":  imagesFolder,
            "footage": footageFolder,
            "audio":   audioFolder,
            "vector":  vectorFolder
        };

        // Find any stray category folders outside of elements and move their
        // subfolders into the matching target folder. Loose files inside those
        // stray folders are left in place and handled by the per-item loop below.
        for (var i = project.numItems; i >= 1; i--) {
            var item = project.item(i);
            if (!(item instanceof FolderItem)) continue;
            if (isDescendantOf(item, elementsFolder)) continue;
            if (item === elementsFolder) continue;

            var target = categoryTargets[item.name.toLowerCase()];
            if (!target) continue;

            for (var j = item.numItems; j >= 1; j--) {
                var child = item.item(j);
                if (child instanceof FolderItem) {
                    child.parentFolder = target;
                }
            }
        }

        // Sort all file-based footage items into the correct category folder.
        // Determines the correct target per item, so assets in the wrong category
        // folder (e.g. a .ai file sitting inside images) are also corrected.
        for (var i = project.numItems; i >= 1; i--) {
            var item = project.item(i);

            if (!(item instanceof FootageItem)) continue;
            if (!(item.mainSource instanceof FileSource)) continue;

            var fileName = item.mainSource.file ? item.mainSource.file.name.toLowerCase() : "";
            var targetFolder;

            if (fileName.match(/\.(jpg|jpeg|psd|png|tif|tiff|exr|pdf|bmp|dng|gif)$/i)) {
                targetFolder = imagesFolder;
            } else if (fileName.match(/\.(ai|eps|svg)$/i)) {
                targetFolder = vectorFolder;
            } else if (fileName.match(/\.(mov|mp4|avi|mkv|mxf|m4v|mpg|mpeg|r3d|3gp|wmv)$/i)) {
                targetFolder = footageFolder;
            } else if (fileName.match(/\.(aif|aiff|wav|mp3|flac|m4a|wma)$/i)) {
                targetFolder = audioFolder;
            } else {
                // Unknown type — leave alone if already inside elements, otherwise catch-all to elements root
                if (!isDescendantOf(item, elementsFolder)) {
                    item.parentFolder = elementsFolder;
                }
                continue;
            }

            // Skip if already in the correct category folder (at any depth)
            if (isDescendantOf(item, targetFolder)) continue;

            item.parentFolder = targetFolder;
        }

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

        // --- Label indices (AE defaults) ---
        var LABEL = {
            NONE: 0, RED: 1, YELLOW: 2, AQUA: 3, PINK: 4, LAVENDER: 5, PEACH: 6,
            SEAFOAM: 7, BLUE: 8, GREEN: 9, PURPLE: 10, ORANGE: 11, CYAN: 14,
            SANDSTONE: 15, DARKGREEN: 16
        };

        var rules = [
            { type: "normal", names: ["audio"],   label: LABEL.PINK },
            { type: "normal", names: ["footage"], label: LABEL.AQUA },
            { type: "normal", names: ["images"],  label: LABEL.LAVENDER },
            { type: "normal", names: ["vector"],  label: LABEL.PEACH }
        ];

        function matchesName(name, candidates) {
            var ln = (name || "").toString().toLowerCase();
            for (var i = 0; i < candidates.length; i++) {
                if (ln === candidates[i].toLowerCase()) return true;
            }
            return false;
        }

        var items = app.project.items;
        var n = items.length;

        var childrenMap = {};
        function getId(it) {
            try { return it.id; } catch (e) {}
            return (it ? (it.toString() + "|" + it.name + "|" + it.typeName) : Math.random().toString());
        }

        var candidateFolders = [];
        for (var i = 1; i <= n; i++) {
            var it = items[i];
            if (!it) continue;
            if (it.parentFolder) {
                var pid = getId(it.parentFolder);
                if (!childrenMap[pid]) childrenMap[pid] = [];
                childrenMap[pid].push(it);
            }
            if (it instanceof FolderItem) candidateFolders.push(it);
        }

        var labeledIds = {};
        function markLabeled(it) { labeledIds[getId(it)] = true; }
        function wasLabeled(it)  { return !!labeledIds[getId(it)]; }

        function forEachDescendant(folderItem, fn) {
            var stack = [folderItem];
            while (stack.length) {
                var current = stack.pop();
                var kids = childrenMap[getId(current)] || [];
                for (var i = 0; i < kids.length; i++) {
                    var child = kids[i];
                    fn(child);
                    if (child instanceof FolderItem) stack.push(child);
                }
            }
        }

        function labelItem(it, labelIndex, force) {
            if (!(it instanceof FolderItem)) return; // never relabel assets
            try {
                if (force || it.label !== labelIndex) it.label = labelIndex;
                markLabeled(it);
            } catch (e) {}
        }

        function applyNormalRule(folder, labelIndex) {
            if (!wasLabeled(folder)) labelItem(folder, labelIndex, false);
            forEachDescendant(folder, function(child) {
                if (!wasLabeled(child)) labelItem(child, labelIndex, false);
            });
        }

        for (var r = 0; r < rules.length; r++) {
            var rule = rules[r];
            for (var f = 0; f < candidateFolders.length; f++) {
                var fol = candidateFolders[f];
                if (!fol) continue;
                if (matchesName(fol.name, rule.names)) {
                    applyNormalRule(fol, rule.label);
                }
            }
        }

        app.endUndoGroup();
    }

    collectAssets();
}
