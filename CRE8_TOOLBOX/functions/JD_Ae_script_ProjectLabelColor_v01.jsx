/*  After Effects ExtendScript
    Project Labeler – folder-name driven relabeling
    v1.3
*/

(function relabelByFolderNames() {
    if (!app.project) {
        alert("No project open.");
        return;
    }

    app.beginUndoGroup("Relabel Project Folders by Name");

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
        { type: "special", names: ["comps"],               label: LABEL.SANDSTONE, override: false },
        { type: "special", names: ["elements"],            label: LABEL.PINK,       override: false }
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
})();
