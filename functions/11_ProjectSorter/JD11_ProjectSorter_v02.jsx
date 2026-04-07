{
    function organizeProject() {
        app.beginUndoGroup("Organize Project");

        var project = app.project;
        var rootFolder = project.rootFolder;
        var compsFolder;
        var solidsFolder;
        var elementsFolder;
        var precompsFolder;
        var footageFolder;
        var audioFolder;
        var vectorFolder;
        var imagesFolder;
        var imgSeqFolder;

        // Returns true if item lives anywhere inside ancestor (at any depth)
        function isDescendantOf(item, ancestor) {
            var parent = item.parentFolder;
            while (parent && parent !== rootFolder) {
                if (parent === ancestor) return true;
                parent = parent.parentFolder;
            }
            return false;
        }

        // Function to recursively move items to the root folder.
        // Skips compsFolder and anything already inside it so comp structure is preserved.
        function moveToRoot(item) {
            if (item === compsFolder) return;
            if (isDescendantOf(item, compsFolder)) return;

            if (item instanceof FolderItem) {
                // Process child items first
                for (var j = item.numItems; j >= 1; j--) {
                    moveToRoot(item.item(j));
                }
                // Move the folder itself to the root if it's not already there
                if (item.parentFolder !== rootFolder) {
                    item.parentFolder = rootFolder;
                }
            } else {
                // Move non-folder items to root
                if (item.parentFolder !== rootFolder) {
                    item.parentFolder = rootFolder;
                }
            }
        }

        // Function to delete empty folders
        function deleteEmptyFolders() {
            for (var i = project.numItems; i >= 1; i--) {
                var item = project.item(i);
                if (item instanceof FolderItem && item.numItems === 0 && item !== rootFolder) {
                    item.remove();
                }
            }
        }

        // Function to create or get a folder
        function getOrCreateFolder(name, parentFolder) {
            for (var i = 1; i <= parentFolder.numItems; i++) {
                var item = parentFolder.item(i);
                if (item instanceof FolderItem && item.name === name) {
                    return item;
                }
            }
            return parentFolder.items.addFolder(name);
        }

        // Function to move compositions to the "comps" folder, skipping any already inside it
        function moveCompositionsToFolder() {
            var compositions = [];
            for (var i = project.numItems; i >= 1; i--) {
                var item = project.item(i);
                if (item instanceof CompItem && !isDescendantOf(item, compsFolder)) {
                    compositions.push(item);
                }
            }
            for (var j = 0; j < compositions.length; j++) {
                compositions[j].parentFolder = compsFolder;
            }
        }

        // Function to sort solids into the "solids" folder
        function sortSolidsIntoFolder() {
            var solids = [];
            for (var i = project.numItems; i >= 1; i--) {
                var item = project.item(i);
                if (item instanceof FootageItem && item.mainSource instanceof SolidSource) {
                    solids.push(item);
                }
            }
            for (var j = 0; j < solids.length; j++) {
                solids[j].parentFolder = solidsFolder;
            }
        }

        // Function to sort remaining assets into the "elements" folder
        function sortRemainingAssetsIntoFolder() {
            var remainingItems = [];
            for (var i = project.numItems; i >= 1; i--) {
                var item = project.item(i);
                // Check if the item is not already in a special folder
                if (item.parentFolder === rootFolder && 
                    item !== compsFolder && 
                    item !== solidsFolder && 
                    item !== elementsFolder) {
                    remainingItems.push(item);
                }
            }
            for (var j = 0; j < remainingItems.length; j++) {
                remainingItems[j].parentFolder = elementsFolder;
            }
        }

        // Function to sort precompositions into the " pre" folder within the "comps" folder
        function sortPrecompsIntoFolder() {
            var precompositions = [];
            var allComps = [];
            var usedAsPrecomp = {};  // Use an object to track precompositions

            // Collect all compositions
            for (var i = project.numItems; i >= 1; i--) {
                var item = project.item(i);
                if (item instanceof CompItem) {
                    allComps.push(item);
                }
            }

            // Check which compositions are used as precomps in other compositions
            for (var i = 0; i < allComps.length; i++) {
                var comp = allComps[i];
                for (var j = 1; j <= comp.numLayers; j++) {
                    var layer = comp.layer(j);
                    if (layer.source instanceof CompItem) {
                        usedAsPrecomp[layer.source.id] = true;
                    }
                }
            }

            // Move precompositions to the " pre" folder
            for (var i = 0; i < allComps.length; i++) {
                var comp = allComps[i];
                if (usedAsPrecomp[comp.id]) {
                    precompositions.push(comp);
                }
            }

            for (var k = 0; k < precompositions.length; k++) {
                precompositions[k].parentFolder = precompsFolder;
            }
        }

        // Function to sort comps in the "comps" folder into named subfolders by name prefix.
        // Checks "integ" before "int" to avoid short-circuit mismatches.
        function sortCompsIntoSubfolders() {
            var categories = [
                { prefix: "integ", folder: "integ" },
                { prefix: "int",   folder: "int"   },
                { prefix: "rvw",   folder: "rvw"   },
                { prefix: "rev",   folder: "rev"   },
                { prefix: "title", folder: "title" },
                { prefix: "ec",    folder: "ec"    },
                { prefix: "l3",    folder: "l3"    },
                { prefix: "bug",   folder: "bug"   },
                { prefix: "vfx",   folder: "vfx"   }
            ];

            for (var i = compsFolder.numItems; i >= 1; i--) {
                var item = compsFolder.item(i);
                if (!(item instanceof CompItem)) continue;

                var nameLower = item.name.toLowerCase();
                for (var k = 0; k < categories.length; k++) {
                    var p = categories[k].prefix;
                    // Match prefix followed by "_" or " " (e.g. "rvw_v01" or "rvw v01")
                    if (nameLower.indexOf(p + "_") === 0 || nameLower.indexOf(p + " ") === 0) {
                        item.parentFolder = getOrCreateFolder(categories[k].folder, compsFolder);
                        break;
                    }
                }
            }
        }

        // Function to sort template comps into resources/eGFX and resources/Starter Comps
        function sortResourceComps() {
            var resourcesFolder    = getOrCreateFolder("resources",     rootFolder);
            var egfxFolder         = getOrCreateFolder("eGFX",          resourcesFolder);
            var starterCompsFolder = getOrCreateFolder("Starter Comps", resourcesFolder);

            for (var i = project.numItems; i >= 1; i--) {
                var item = project.item(i);
                if (!(item instanceof CompItem)) continue;

                var name = item.name;

                // "x_CRE8_Overlay" comps → eGFX
                if (name.toLowerCase().indexOf("x_cre8_overlay") !== -1) {
                    item.parentFolder = egfxFolder;

                // "proj_gfx##_fps_element_description" comps → Starter Comps
                } else if (name.toLowerCase().indexOf("proj_gfx") === 0) {
                    item.parentFolder = starterCompsFolder;
                }
            }
        }

        // Function to sort assets in the "elements" folder into subfolders
        function sortElementsFolder() {
            footageFolder = getOrCreateFolder("footage", elementsFolder);
            audioFolder = getOrCreateFolder("audio", elementsFolder);
            vectorFolder = getOrCreateFolder("vector", elementsFolder);
            imagesFolder = getOrCreateFolder("images", elementsFolder);

            for (var i = elementsFolder.numItems; i >= 1; i--) {
                var item = elementsFolder.item(i);
                if (item instanceof FootageItem) {
                    var source = item.mainSource;
                    var fileName = source.file ? source.file.name.toLowerCase() : "";

                    if (fileName.match(/\.(jpg|jpeg|psd|png|tif|tiff|exr|pdf|bmp|dng|gif)$/i)) {
                        item.parentFolder = imagesFolder;
                    } else if (fileName.match(/\.(ai|eps)$/i)) {
                        item.parentFolder = vectorFolder;
                    } else if (fileName.match(/\.(mov|mp4|avi|mkv|mxf|m4v|mpg|mpeg|r3d|3gp|wmv)$/i)) {
                        item.parentFolder = footageFolder;
		    } else if (fileName.match(/\.(aif|aiff|wav|mp3|flac|m4a|wma)$/i)) {
                        item.parentFolder = audioFolder;	
                    } else {
                        item.parentFolder = elementsFolder;
                    }
                }
            }
        }

        // Create comps folder structure first so known comp folders are preserved during flattening
        compsFolder    = getOrCreateFolder("comps", rootFolder);
        precompsFolder = getOrCreateFolder(" pre",  compsFolder);

        // Move known comp category folders into comps BEFORE flattening to preserve their contents
        var knownCompFolderNames = {
            "int": true, "integ": true, "rvw": true, "rev": true,
            "title": true, "ec": true, "l3": true, "bug": true, "vfx": true
        };
        for (var i = project.numItems; i >= 1; i--) {
            var item = project.item(i);
            if (!(item instanceof FolderItem)) continue;
            if (item === compsFolder || isDescendantOf(item, compsFolder)) continue;
            if (knownCompFolderNames[item.name.toLowerCase()]) {
                item.parentFolder = compsFolder;
            }
        }

        // Flatten everything outside comps to root
        for (var i = 1; i <= project.numItems; i++) {
            moveToRoot(project.item(i));
        }

        // Delete remaining empty folders
        deleteEmptyFolders();

        // Create or get the "solids" folder
        solidsFolder = getOrCreateFolder("solids", rootFolder);

        // Create or get the "elements" folder
        elementsFolder = getOrCreateFolder("elements", rootFolder);

        // Move compositions to the "comps" folder
        moveCompositionsToFolder();

        // Sort solids into the "solids" folder
        sortSolidsIntoFolder();

        // Sort remaining assets into the "elements" folder
        sortRemainingAssetsIntoFolder();

        // Sort precompositions into the " pre" folder within the "comps" folder
        sortPrecompsIntoFolder();

        // Sort comps into named subfolders by name prefix (rvw, int, integ, etc.)
        sortCompsIntoSubfolders();

        // Sort template comps into resources/eGFX and resources/Starter Comps
        sortResourceComps();

        // Sort elements into subfolders within the "elements" folder
        sortElementsFolder();

// --- Label indices (AE defaults) ---
    var LABEL = {
        NONE: 0,
        RED: 1,
        YELLOW: 2,
        AQUA: 3,
        PINK: 4,
        LAVENDER: 5,
        PEACH: 6,
	    SEAFOAM: 7,
        BLUE: 8,
        GREEN: 9,
        PURPLE: 10,
        ORANGE: 11,
        CYAN: 14,
        SANDSTONE: 15,
        DARKGREEN: 16
    };

    // --- Rules in priority order (first match wins unless an override rule forces re-label) ---
    // type: "normal"  -> label folder + all descendants (skips items already labeled by earlier rules)
    // type: "special" -> clear folder label; label descendants
    //   - override: true  -> force-label descendants even if already labeled by previous rules
    //   - override: false -> only label descendants that were not labeled by previous rules
    var rules = [
        { type: "normal",  names: ["int"],                 label: LABEL.BLUE },        // Blue (8)
        { type: "normal",  names: ["integ"],               label: LABEL.CYAN },        // Cyan (14)
        { type: "normal",  names: ["rvw","rev"],           label: LABEL.GREEN },       // Green (9)
        { type: "normal",  names: ["title"],               label: LABEL.ORANGE },      // Orange (11)
        { type: "normal",  names: ["ec"],                  label: LABEL.YELLOW },      // Yellow (2)
        { type: "normal",  names: ["l3","bug"],            label: LABEL.DARKGREEN },   // Dark Green (16)
        { type: "normal",  names: ["vfx"],                 label: LABEL.PURPLE },      // Purple (10)
        { type: "normal",  names: ["footage"],             label: LABEL.AQUA },        // Aqua (3)
        { type: "normal",  names: ["images"],              label: LABEL.LAVENDER },    // Lavender (5)
        { type: "normal",  names: ["vector"],              label: LABEL.PEACH },       // Peach (6)

        // SOLIDS: remove folder label; force all descendants to Red (override=true)
        { type: "special", names: ["solid","solids"],      label: LABEL.RED, override: true },

        // "comps" and "elements": remove folder label; only label descendants not already labeled this run
        { type: "special", names: ["comps"],                              label: LABEL.SANDSTONE, override: false },
        { type: "special", names: ["elements"],                           label: LABEL.PINK,      override: false },

        // resources folders: clear folder label, leave contents alone
        { type: "special", names: ["resources", "eGFX", "Starter Comps"], label: LABEL.NONE,      override: false }
    ];

    // --- Utility: case-insensitive exact match ---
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

        if (it instanceof FolderItem) {
            candidateFolders.push(it);
        }
    }

    // Track which items we've labeled in this run (for non-override behavior)
    var labeledIds = {};
    function markLabeled(it) { labeledIds[getId(it)] = true; }
    function wasLabeled(it) { return !!labeledIds[getId(it)]; }

    function forEachDescendant(folderItem, fn) {
        var stack = [folderItem];
        while (stack.length) {
            var current = stack.pop();
            var kids = childrenMap[getId(current)] || [];
            for (var i = 0; i < kids.length; i++) {
                var child = kids[i];
                fn(child);
                if (child instanceof FolderItem) {
                    stack.push(child);
                }
            }
        }
    }

    function labelItem(it, labelIndex, force) {
        try {
            if (it && (force || it.label !== labelIndex)) {
                it.label = labelIndex;
            }
            markLabeled(it);
        } catch (e) {}
    }

    function clearLabel(it) {
        try { it.label = LABEL.NONE; } catch (e) {}
        // Do not mark as labeled when clearing.
    }

    function applyNormalRule(folder, labelIndex) {
        if (!wasLabeled(folder)) labelItem(folder, labelIndex, false);
        forEachDescendant(folder, function(child) {
            if (!wasLabeled(child)) labelItem(child, labelIndex, false);
        });
    }

    function applySpecialRule(folder, labelIndex, override) {
        // Always clear the folder's label
        clearLabel(folder);
        forEachDescendant(folder, function(child) {
            if (override) {
                // Force relabel regardless of previous markings
                labelItem(child, labelIndex, true);
            } else {
                if (!wasLabeled(child)) labelItem(child, labelIndex, false);
            }
        });
    }

    // Apply rules in order
    for (var r = 0; r < rules.length; r++) {
        var rule = rules[r];
        for (var f = 0; f < candidateFolders.length; f++) {
            var fol = candidateFolders[f];
            if (!fol) continue;

            if (matchesName(fol.name, rule.names)) {
                if (rule.type === "normal") {
                    applyNormalRule(fol, rule.label);
                } else if (rule.type === "special") {
                    applySpecialRule(fol, rule.label, !!rule.override);
                }
            }
        }
    }
        
        app.endUndoGroup();
    }

    // Run the function
    organizeProject();
}
