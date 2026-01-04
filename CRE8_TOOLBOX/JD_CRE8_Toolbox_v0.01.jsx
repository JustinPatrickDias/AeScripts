var panelGlobal = this;

/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":19,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":"JD_CRE8_Toolbox","windowType":"Window","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":true},"text":"JD_CRE8_Toolbox_v0.01","preferredSize":[0,0],"margins":16,"orientation":"column","spacing":10,"alignChildren":["fill","top"]}},"item-16":{"id":16,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"projectLabelColors","text":"Project Label Colors","justify":"center","preferredSize":[150,0],"alignment":null,"helpTip":"deletes guide layers with \"[CRE8]\" for all selected comps"}},"item-17":{"id":17,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"HDinator2000","text":"HD-inator 2000","justify":"center","preferredSize":[150,0],"alignment":null,"helpTip":null}},"item-18":{"id":18,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"txt_txtls","text":"txt & txtls","justify":"center","preferredSize":[150,0],"alignment":null,"helpTip":null}},"item-19":{"id":19,"type":"Button","parentId":22,"style":{"enabled":true,"varName":"xNamer","text":"x_","justify":"center","preferredSize":[70,0],"alignment":null,"helpTip":null}},"item-20":{"id":20,"type":"Button","parentId":22,"style":{"enabled":true,"varName":"pNamer","text":"p_","justify":"center","preferredSize":[70,0],"alignment":null,"helpTip":null}},"item-21":{"id":21,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"projectSorter","text":"Project Sorter","justify":"center","preferredSize":[150,0],"alignment":null,"helpTip":null}},"item-22":{"id":22,"type":"Group","parentId":0,"style":{"enabled":true,"varName":"precompNamer","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["center","center"],"alignment":null}}},"order":[0,16,21,17,18,22,19,20],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":true,"itemReferenceList":"None"}}
*/ 

// JD_CRE8_TOOLBOX
// ===============
var JD_CRE8_Toolbox = (panelGlobal instanceof Panel) ? panelGlobal : new Window("palette", undefined, undefined, {resizeable: true}); 
    if ( !(panelGlobal instanceof Panel) ) JD_CRE8_Toolbox.text = "JD_CRE8_Toolbox_v0.01"; 
    JD_CRE8_Toolbox.orientation = "column"; 
    JD_CRE8_Toolbox.alignChildren = ["fill","top"]; 
    JD_CRE8_Toolbox.spacing = 10; 
    JD_CRE8_Toolbox.margins = 16; 

// Project Label Colors
var projectLabelColors = JD_CRE8_Toolbox.add("button", undefined, undefined, {name: "projectLabelColors"}); 
    projectLabelColors.helpTip = "Changes label colors of folders and assets in comp window"; 
    projectLabelColors.text = "Project Label Colors"; 
    projectLabelColors.preferredSize.width = 150; 
    projectLabelColors.onClick = function()
    {
        app.beginUndoGroup("Relabel Project Folders by Name");

        // --- Label indices (AE defaults) ---
        var LABEL = 
            {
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
        var rules = 
            [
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
        function matchesName(name, candidates) 
            {
                var ln = (name || "").toString().toLowerCase();
                for (var i = 0; i < candidates.length; i++) {
                    if (ln === candidates[i].toLowerCase()) return true;
                }
                return false;
            }

        var items = app.project.items;
        var n = items.length;

        var childrenMap = {};
        function getId(it) 
            {
                try { return it.id; } catch (e) {}
                return (it ? (it.toString() + "|" + it.name + "|" + it.typeName) : Math.random().toString());
            }

        var candidateFolders = [];
        for (var i = 1; i <= n; i++) 
            {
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

        function forEachDescendant(folderItem, fn) 
            {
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

        function labelItem(it, labelIndex, force) 
            {
                try {
                    if (it && (force || it.label !== labelIndex)) {
                        it.label = labelIndex;
                    }
                    markLabeled(it);
                } catch (e) {}
            }

        function clearLabel(it) 
            {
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
    };

// Project Sorter
var projectSorter = JD_CRE8_Toolbox.add("button", undefined, undefined, {name: "projectSorter"}); 
    projectSorter.text = "Project Sorter"; 
    projectSorter.preferredSize.width = 150; 
    projectSorter.onClick = function()
        {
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

            // Function to recursively move items to the root folder
            function moveToRoot(item) {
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

            // Function to move compositions to the "comps" folder
            function moveCompositionsToFolder() {
                var compositions = [];
                for (var i = project.numItems; i >= 1; i--) {
                    var item = project.item(i);
                    if (item instanceof CompItem) {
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

            // Function to sort precompositions into the "_pre" folder within the "comps" folder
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

                // Move precompositions to the "_pre" folder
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

                        if (fileName.match(/\.(jpg|jpeg|psd|png|tif|tiff|exr|pdf|bmp|dng|gif|heic)$/i)) {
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

            // Move all items to the root folder
            for (var i = 1; i <= project.numItems; i++) {
                moveToRoot(project.item(i));
            }

            // Delete remaining empty folders
            deleteEmptyFolders();

            // Create or get the "comps" folder
            compsFolder = getOrCreateFolder("comps", rootFolder);

            // Create or get the "solids" folder
            solidsFolder = getOrCreateFolder("solids", rootFolder);

            // Create or get the "elements" folder
            elementsFolder = getOrCreateFolder("elements", rootFolder);

            // Create or get the "_pre" folder within the "comps" folder
            precompsFolder = getOrCreateFolder(" pre", compsFolder);

            // Move compositions to the "comps" folder
            moveCompositionsToFolder();

            // Sort solids into the "solids" folder
            sortSolidsIntoFolder();

            // Sort remaining assets into the "elements" folder
            sortRemainingAssetsIntoFolder();

            // Sort precompositions into the "_pre" folder within the "comps" folder
            sortPrecompsIntoFolder();

            // Sort elements into subfolders within the "elements" folder
            sortElementsFolder();

            app.endUndoGroup();
    }

// HDinator2000
var HDinator2000 = JD_CRE8_Toolbox.add("button", undefined, undefined, {name: "HDinator2000"}); 
    HDinator2000.text = "HD-inator 2000"; 
    HDinator2000.preferredSize.width = 150;
    HDinator2000.onClick = function()
    {
        app.beginUndoGroup("Convert UHD Comps to HD");
        try {
                var selectedItems = proj.selection;
                
                if (selectedItems.length === 0) {
                    alert("No compositions selected.");
                } else {
                    var processedCount = 0;
                    var skippedCount = 0;
                    
                    for (var i = 0; i < selectedItems.length; i++) {
                        var item = selectedItems[i];
                        
                        // Check if item is a composition
                        if (item instanceof CompItem) {
                            var compName = item.name;
                            
                            // Check if comp is 3840x2160 and has "_uhd" in name
                            if (item.width === 3840 && item.height === 2160 && compName.indexOf("_uhd") !== -1) {
                                
                                // Create new HD comp name
                                var hdCompName = compName.replace("_uhd", "_hd");
                                
                                // Create new 1920x1080 comp
                                var hdComp = proj.items.addComp(
                                    hdCompName,
                                    1920,
                                    1080,
                                    item.pixelAspect,
                                    item.duration,
                                    item.frameRate
                                );
                                
                                // Move to same folder as original comp
                                if (item.parentFolder) {
                                    hdComp.parentFolder = item.parentFolder;
                                }
                                
                                // Add the UHD comp as a layer in the HD comp
                                var uhdLayer = hdComp.layers.add(item);
                                
                                // Scale to 50%
                                uhdLayer.property("ADBE Transform Group").property("ADBE Scale").setValue([50, 50]);
                                
                                // Match work area
                                hdComp.workAreaStart = item.workAreaStart;
                                hdComp.workAreaDuration = item.workAreaDuration;
                                
                                processedCount++;
                            } else {
                                skippedCount++;
                            }
                        }
                    }
                    
                    alert("Processing complete!\n\nProcessed: " + processedCount + " comp(s)\nSkipped: " + skippedCount + " comp(s)");
                }
        } catch (e) {
            alert("Error: " + e.toString());
        }

        app.endUndoGroup();
    }

// txt_txtls
var txt_txtls = JD_CRE8_Toolbox.add("button", undefined, undefined, {name: "txt_txtls"}); 
    txt_txtls.text = "txt & txtls"; 
    txt_txtls.preferredSize.width = 150;
    txt_txtls.onClick = function()
    {
        var selectedItems = app.project.selection;
        if (selectedItems.length === 0) 
            {
                alert("Please select one or more comps in the Project panel.");
            }
        else 
            {
                app.beginUndoGroup("Duplicate Comps with _txt and _txtls");
                for (var i = 0; i < selectedItems.length; i++) 
                    {
                        var item = selectedItems[i];
                        if (item instanceof CompItem) {
                            // Duplicate with _txt
                            var txtComp = item.duplicate();
                            txtComp.name = item.name + "_txt";
                            // Duplicate with _txtls
                            var txtlsComp = item.duplicate();
                            txtlsComp.name = item.name + "_txtls";
                        }
                    }
                app.endUndoGroup();
            }
    }

// Group - Precomp Namer
var precompNamer = JD_CRE8_Toolbox.add("group", undefined, {name: "precompNamer"}); 
    precompNamer.orientation = "row"; 
    precompNamer.alignChildren = ["center","center"]; 
    precompNamer.spacing = 10; 
    precompNamer.margins = 0; 

// x_
var xNamer = precompNamer.add("button", undefined, undefined, {name: "xNamer"}); 
    xNamer.text = "x_"; 
    xNamer.preferredSize.width = 70;
    xNamer.onClick = function()
    {
        var selectedItems = proj.selection;
        if (selectedItems.length === 0) 
            {
                alert("Please select one or more compositions.");
                return;
            }
        app.beginUndoGroup("x_PrecompNamer");
        for (var i = 0; i < selectedItems.length; i++) 
            {
                var item = selectedItems[i];
                if (item instanceof CompItem) 
                    {
                        var name = item.name;
                        if (name.indexOf("p_") === 0)
                            {
                                item.name = name.replace(/^p_/, "x_");
                            }
                        else if (name.indexOf("x_") !== 0)
                            {
                                item.name = "x_" + name;
                            }
                        // If name already starts with x_, leave it unchanged
                    }
            }
        app.endUndoGroup();
    }
    
// p_
var pNamer = precompNamer.add("button", undefined, undefined, {name: "pNamer"}); 
    pNamer.text = "p_"; 
    pNamer.preferredSize.width = 70;
    pNamer.onClick = function () 
    {
        // Begin undo group for a reversible operation
        app.beginUndoGroup("pre_Namer");

        // Get the selected items in the Project panel
        var selectedItems = app.project.selection;

        for (var i = 0; i < selectedItems.length; i++) {
            var item = selectedItems[i];

            // Ensure the item is a composition
            if (item instanceof CompItem) {
                var itemName = item.name;

                // Check if the name starts with "p_", replace it with "pre_"
                if (itemName.indexOf("pre_") === 0) {
                    item.name = "p_" + itemName.substring(4);
                }
                // If the name doesn't start with "x_", "p_", or "pre_", add "pre_"
                else if (itemName.indexOf("x_") !== 0 && itemName.indexOf("p_") !== 0) {
                    item.name = "p_" + itemName;
                }
            }
    }
    // End undo group
    app.endUndoGroup();
    }
    
JD_CRE8_Toolbox.layout.layout(true);
JD_CRE8_Toolbox.layout.resize();
JD_CRE8_Toolbox.onResizing = JD_CRE8_Toolbox.onResize = function () { this.layout.resize(); }

if ( JD_CRE8_Toolbox instanceof Window ) JD_CRE8_Toolbox.show();

