{
    function collectComps() {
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

        // Merges duplicate same-name folders within a parent, then recurses into children
        function consolidateDuplicateFolders(parentFolder) {
            var seen = [];
            for (var i = 1; i <= parentFolder.numItems; i++) {
                var item = parentFolder.item(i);
                if (!(item instanceof FolderItem)) continue;
                var key = item.name.toLowerCase();
                var found = false;
                for (var k = 0; k < seen.length; k++) {
                    if (seen[k].name === key) { seen[k].folders.push(item); found = true; break; }
                }
                if (!found) seen.push({ name: key, folders: [item] });
            }
            for (var k = 0; k < seen.length; k++) {
                var folders = seen[k].folders;
                if (folders.length <= 1) continue;
                var primary = folders[0];
                for (var d = 1; d < folders.length; d++) {
                    var dupe = folders[d];
                    for (var j = dupe.numItems; j >= 1; j--) {
                        dupe.item(j).parentFolder = primary;
                    }
                    dupe.remove();
                }
            }
            for (var i = 1; i <= parentFolder.numItems; i++) {
                var item = parentFolder.item(i);
                if (item instanceof FolderItem) consolidateDuplicateFolders(item);
            }
        }

        // Rename legacy underscore-prefixed folders project-wide before any sorting
        for (var i = project.numItems; i >= 1; i--) {
            var item = project.item(i);
            if (!(item instanceof FolderItem)) continue;
            if (item.name === "_pre")    item.name = " pre";
            if (item.name === "_global") item.name = " global";
        }

        var compsFolder    = getOrCreateFolder("comps", rootFolder);
        var precompsFolder = getOrCreateFolder(" pre",  compsFolder);
        var sortFolder     = getOrCreateFolder(" sort", compsFolder);

        // Folder names that get moved wholesale into comps when found outside it
        var knownNames = {
            "int": true, "integ": true, "rvw": true, "rev": true,
            "title": true, "ec": true, "l3": true, "bug": true,
            "vfx": true, "global": true, " global": true,
            "pre": true, " pre": true
        };

        // Pass 1: Move known-name folders from outside comps into comps wholesale
        for (var i = project.numItems; i >= 1; i--) {
            var item = project.item(i);
            if (!(item instanceof FolderItem)) continue;
            if (item === compsFolder) continue;
            if (isDescendantOf(item, compsFolder)) continue;
            if (knownNames[item.name.toLowerCase()]) {
                item.parentFolder = compsFolder;
            }
        }

        // Consolidate any duplicate same-name folders created by pass 1
        consolidateDuplicateFolders(compsFolder);

        // Pass 2: Move all remaining comps not yet inside comps in flat
        for (var i = project.numItems; i >= 1; i--) {
            var item = project.item(i);
            if (!(item instanceof CompItem)) continue;
            if (isDescendantOf(item, compsFolder)) continue;
            item.parentFolder = compsFolder;
        }

        // Pass 3: Detect which comps are used as precomps, then move only those
        // sitting directly in compsFolder to " pre" — leaves comps in named subfolders alone
        var allComps = [];
        var usedAsPrecomp = {};
        for (var i = project.numItems; i >= 1; i--) {
            var item = project.item(i);
            if (item instanceof CompItem) allComps.push(item);
        }
        for (var i = 0; i < allComps.length; i++) {
            var comp = allComps[i];
            for (var j = 1; j <= comp.numLayers; j++) {
                var layer = comp.layer(j);
                if (layer.source instanceof CompItem) {
                    usedAsPrecomp[layer.source.id] = true;
                }
            }
        }
        for (var i = compsFolder.numItems; i >= 1; i--) {
            var item = compsFolder.item(i);
            if (item instanceof CompItem && usedAsPrecomp[item.id]) {
                item.parentFolder = precompsFolder;
            }
        }

        // Pass 4: Move unrecognized folders sitting directly in comps to _sort
        for (var i = compsFolder.numItems; i >= 1; i--) {
            var item = compsFolder.item(i);
            if (!(item instanceof FolderItem)) continue;
            if (item === precompsFolder || item === sortFolder) continue;
            if (!knownNames[item.name.toLowerCase()]) {
                item.parentFolder = sortFolder;
            }
        }

        // Pass 5: Move any remaining loose comps directly in comps to _sort
        for (var i = compsFolder.numItems; i >= 1; i--) {
            var item = compsFolder.item(i);
            if (item instanceof CompItem) {
                item.parentFolder = sortFolder;
            }
        }

        // Pass 6: Move all comps starting with "x_" anywhere in comps into " global"
        var globalFolder = getOrCreateFolder(" global", compsFolder);
        for (var i = project.numItems; i >= 1; i--) {
            var item = project.item(i);
            if (!(item instanceof CompItem)) continue;
            if (!isDescendantOf(item, compsFolder)) continue;
            if (isDescendantOf(item, globalFolder)) continue;
            if (item.name.toLowerCase().indexOf("x_") === 0) {
                item.parentFolder = globalFolder;
            }
        }

        // Pass 7: Sort template comps into resources/eGFX and resources/Starter Comps
        var resourcesFolder    = getOrCreateFolder("resources",    rootFolder);
        var egfxFolder         = getOrCreateFolder("eGFX",         resourcesFolder);
        var starterCompsFolder = getOrCreateFolder("Starter Comps", resourcesFolder);

        for (var i = project.numItems; i >= 1; i--) {
            var item = project.item(i);
            if (!(item instanceof CompItem)) continue;
            if (!isDescendantOf(item, compsFolder)) continue;

            var name = item.name;

            if (name.toLowerCase().indexOf("x_cre8_overlay") !== -1) {
                if (!isDescendantOf(item, egfxFolder)) item.parentFolder = egfxFolder;
            } else if (name.toLowerCase().indexOf("proj_gfx") === 0) {
                if (!isDescendantOf(item, starterCompsFolder)) item.parentFolder = starterCompsFolder;
            }
        }

        // Delete empty folders, looping until no more are found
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
    }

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
        { type: "normal",  names: ["int"],        label: LABEL.BLUE },        // Blue (8)
        { type: "normal",  names: ["integ"],      label: LABEL.CYAN },        // Cyan (14)
        { type: "normal",  names: ["rvw","rev"],  label: LABEL.GREEN },       // Green (9)
        { type: "normal",  names: ["title"],      label: LABEL.ORANGE },      // Orange (11)
        { type: "normal",  names: ["ec"],         label: LABEL.YELLOW },      // Yellow (2)
        { type: "normal",  names: ["l3","bug"],   label: LABEL.DARKGREEN },   // Dark Green (16)
        { type: "normal",  names: ["vfx"],        label: LABEL.PURPLE },      // Purple (10)

        // "comps": clear folder label; only label descendants not already labeled this run
        { type: "special", names: ["comps"],      label: LABEL.SANDSTONE, override: false }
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
        try {
            if (it && (force || it.label !== labelIndex)) {
                it.label = labelIndex;
            }
            markLabeled(it);
        } catch (e) {}
    }

    function clearLabel(it) {
        try { it.label = LABEL.NONE; } catch (e) {}
    }

    function applyNormalRule(folder, labelIndex) {
        if (!wasLabeled(folder)) labelItem(folder, labelIndex, false);
        forEachDescendant(folder, function(child) {
            if (!wasLabeled(child)) labelItem(child, labelIndex, false);
        });
    }

    function applySpecialRule(folder, labelIndex, override) {
        clearLabel(folder);
        forEachDescendant(folder, function(child) {
            if (override) {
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

    app.beginUndoGroup("Collect Comps");
    collectComps();
    app.endUndoGroup();
}
