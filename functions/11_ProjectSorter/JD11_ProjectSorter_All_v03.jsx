{
    function organizeProject() {
        app.beginUndoGroup("Sort Project");

        var project    = app.project;
        var rootFolder = project.rootFolder;

        // ── Label constants ────────────────────────────────────────────────
        var LABEL = {
            NONE:      0,  RED:       1,  YELLOW:    2,  AQUA:      3,
            PINK:      4,  LAVENDER:  5,  PEACH:     6,  SEAFOAM:   7,
            BLUE:      8,  GREEN:     9,  PURPLE:   10,  ORANGE:   11,
            CYAN:     14,  SANDSTONE:15,  DARKGREEN:16
        };

        // ── Category definitions — priority order (integ before int is critical) ──
        var categories = [
            {
                key: "integ",  folderName: "integ",  label: LABEL.CYAN,
                test: function(n) { return n.indexOf("_integ") !== -1; }
            },
            {
                key: "int",    folderName: "int",    label: LABEL.BLUE,
                test: function(n) { return n.indexOf("_int") !== -1 && n.indexOf("_integ") === -1; }
            },
            {
                key: "rvw",    folderName: "rvw",    label: LABEL.GREEN,
                test: function(n) { return n.indexOf("_rvw") !== -1 || n.indexOf("_rev") !== -1; }
            },
            {
                key: "title",  folderName: "title",  label: LABEL.ORANGE,
                test: function(n) { return n.indexOf("_title") !== -1; }
            },
            {
                key: "ec",     folderName: "ec",     label: LABEL.YELLOW,
                test: function(n) { return n.indexOf("_ec") !== -1; }
            },
            {
                key: "L3",     folderName: "L3",     label: LABEL.DARKGREEN,
                test: function(n) { return n.toLowerCase().indexOf("l3") !== -1; }
            },
            {
                key: "bug",    folderName: "bug",    label: LABEL.DARKGREEN,
                test: function(n) { return n.indexOf("_bug") !== -1; }
            },
            {
                key: "vfx",    folderName: "vfx",    label: LABEL.PURPLE,
                test: function(n) { return n.indexOf("_vfx") !== -1; }
            }
        ];

        // ── Helpers ────────────────────────────────────────────────────────
        function getOrCreateFolder(folderName, parent) {
            for (var i = 1; i <= parent.numItems; i++) {
                var it = parent.item(i);
                if (it instanceof FolderItem && it.name === folderName) return it;
            }
            return parent.items.addFolder(folderName);
        }

        function getCatLabel(key) {
            for (var c = 0; c < categories.length; c++) {
                if (categories[c].key === key) return categories[c].label;
            }
            return LABEL.NONE;
        }

        // Returns the category key for a comp name.
        // "global" = x_ prefix (excluding x_CRE8_Overlay)
        // Named category key = first match in categories[]
        // "sort" = no match
        function getCategoryKey(compName) {
            var lower = compName.toLowerCase();
            if (lower.indexOf("x_") === 0 && lower.indexOf("x_cre8_overlay") !== 0) {
                return "global";
            }
            for (var c = 0; c < categories.length; c++) {
                if (categories[c].test(compName)) return categories[c].key;
            }
            return "sort";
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

        // ── Phase 1: Build folder structure ────────────────────────────────
        var compsFolder    = getOrCreateFolder("comps",    rootFolder);
        var elementsFolder = getOrCreateFolder("elements", rootFolder);
        var solidsFolder   = getOrCreateFolder("solids",   rootFolder);

        var globalFolder   = getOrCreateFolder(" global", compsFolder);
        var sortFolder     = getOrCreateFolder(" sort",   compsFolder);

        // One folder + pre folder per category, all under comps
        var catMap = {}; // key -> { folder, preFolder }
        for (var c = 0; c < categories.length; c++) {
            var cat       = categories[c];
            var catFolder = getOrCreateFolder(cat.folderName, compsFolder);
            var preFolder = getOrCreateFolder(" pre", catFolder);
            catMap[cat.key] = { folder: catFolder, preFolder: preFolder };
        }

        var footageFolder = getOrCreateFolder("footage", elementsFolder);
        var imagesFolder  = getOrCreateFolder("images",  elementsFolder);
        var audioFolder   = getOrCreateFolder("audio",   elementsFolder);
        var miscFolder    = getOrCreateFolder("misc",    elementsFolder);

        // ── Phase 2: Snapshot all project items ────────────────────────────
        // project.items is a flat list of ALL items regardless of folder nesting
        var allComps   = [];
        var allFootage = [];
        var allSolids  = [];

        for (var i = 1; i <= project.numItems; i++) {
            var it = project.item(i);
            if (it instanceof CompItem) {
                allComps.push(it);
            } else if (it instanceof FootageItem) {
                if (it.mainSource instanceof SolidSource) {
                    allSolids.push(it);
                } else {
                    allFootage.push(it);
                }
            }
        }

        // ── Phase 3: Sort solids ───────────────────────────────────────────
        for (var i = 0; i < allSolids.length; i++) {
            allSolids[i].parentFolder = solidsFolder;
            allSolids[i].label        = LABEL.RED;
        }

        // ── Phase 4: Sort footage / images / audio / misc ─────────────────
        for (var i = 0; i < allFootage.length; i++) {
            var item     = allFootage[i];
            var src      = item.mainSource;
            var fileName = (src && src.file) ? src.file.name.toLowerCase() : "";

            if (/\.(mp4|mov|avi|mkv|mxf|m4v|mpg|mpeg|r3d|3gp|wmv)$/.test(fileName)) {
                item.parentFolder = footageFolder;
                item.label        = LABEL.AQUA;
            } else if (/\.(jpg|jpeg|psd|png|tif|tiff|exr|pdf|bmp|dng|gif|webp)$/.test(fileName)) {
                item.parentFolder = imagesFolder;
                item.label        = LABEL.LAVENDER;
            } else if (/\.(aif|aiff|wav|mp3|flac|m4a|wma)$/.test(fileName)) {
                item.parentFolder = audioFolder;
                item.label        = LABEL.PINK;
            } else {
                item.parentFolder = miscFolder;
                item.label        = LABEL.PEACH;
            }
        }

        // ── Phase 5: Assign a category key to every comp ──────────────────
        var compCatKey = {}; // compId -> category key string
        for (var i = 0; i < allComps.length; i++) {
            var comp           = allComps[i];
            compCatKey[comp.id] = getCategoryKey(comp.name);
        }

        // ── Phase 6: Determine which "sort" comps are precomps ────────────
        // For each named-category comp, scan its direct layers.
        // Track which categories each "sort" comp is used in as a direct layer.
        // (Comps with their own category name are never reclassified as precomps.)
        var precompInCats = {}; // compId -> { catKey: true, ... }

        for (var i = 0; i < allComps.length; i++) {
            var mainComp   = allComps[i];
            var mainCatKey = compCatKey[mainComp.id];

            // Only scan named-category comps (not global, not sort)
            if (mainCatKey === "global" || mainCatKey === "sort") continue;

            for (var j = 1; j <= mainComp.numLayers; j++) {
                try {
                    var layer = mainComp.layer(j);
                    if (!(layer.source instanceof CompItem)) continue;

                    var preId = layer.source.id;

                    // Only track comps that have no category name of their own
                    if (compCatKey[preId] !== "sort") continue;

                    if (!precompInCats[preId]) precompInCats[preId] = {};
                    precompInCats[preId][mainCatKey] = true;
                } catch (e) { /* skip layers with no accessible source */ }
            }
        }

        // ── Phase 7: Move all comps to their final folders ─────────────────
        for (var i = 0; i < allComps.length; i++) {
            var comp   = allComps[i];
            var catKey = compCatKey[comp.id];

            if (catKey === "global") {
                // x_ prefix comps (excluding x_CRE8_Overlay)
                comp.parentFolder = globalFolder;
                comp.label        = LABEL.SANDSTONE;

            } else if (catKey !== "sort") {
                // Named category — goes in the category folder
                comp.parentFolder = catMap[catKey].folder;
                comp.label        = getCatLabel(catKey);

            } else {
                // No category name — check precomp membership
                var usedIn = precompInCats[comp.id];

                if (!usedIn) {
                    // Not a precomp of any named category → sort
                    comp.parentFolder = sortFolder;
                    comp.label        = LABEL.SANDSTONE;
                } else {
                    // Count categories this comp is precomped in
                    var count     = 0;
                    var singleKey = null;
                    for (var k in usedIn) {
                        if (usedIn.hasOwnProperty(k)) { count++; singleKey = k; }
                    }

                    if (count === 1) {
                        // Belongs to exactly one category → that category's pre folder
                        comp.parentFolder = catMap[singleKey].preFolder;
                        comp.label        = getCatLabel(singleKey);
                    } else {
                        // Used in multiple categories → conflict, goes in global
                        comp.parentFolder = globalFolder;
                        comp.label        = LABEL.SANDSTONE;
                    }
                }
            }
        }

        // ── Phase 8: Apply folder labels ───────────────────────────────────
        compsFolder.label  = LABEL.NONE;
        solidsFolder.label = LABEL.NONE;
        globalFolder.label = LABEL.SANDSTONE;
        sortFolder.label   = LABEL.SANDSTONE;

        for (var c = 0; c < categories.length; c++) {
            var cat = categories[c];
            var cf  = catMap[cat.key];
            cf.folder.label    = cat.label;
            cf.preFolder.label = cat.label;
        }

        footageFolder.label = LABEL.AQUA;
        imagesFolder.label  = LABEL.LAVENDER;
        audioFolder.label   = LABEL.PINK;
        miscFolder.label    = LABEL.PEACH;

        // ── Phase 9: Remove empty folders left over from rearranging ───────
        deleteEmptyFolders();

        app.endUndoGroup();
    }

    organizeProject();
}
