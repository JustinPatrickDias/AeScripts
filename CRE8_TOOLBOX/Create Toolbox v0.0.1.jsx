var panelGlobal = this;

// CRE8_TOOLBOX_V1
var CRE8_Toolbox_v1 = (panelGlobal instanceof Panel) ? panelGlobal : new Window("palette", undefined, undefined, {resizeable: true}); 
    if ( !(panelGlobal instanceof Panel) ) CRE8_Toolbox_v1.text = "CRE8 Toolbox v0.0.1"; 
    CRE8_Toolbox_v1.preferredSize.width = 185; 
    CRE8_Toolbox_v1.preferredSize.height = 230; 
    CRE8_Toolbox_v1.orientation = "column"; 
    CRE8_Toolbox_v1.alignChildren = ["center","top"]; 
    CRE8_Toolbox_v1.spacing = 10; 
    CRE8_Toolbox_v1.margins = 10; 

// PROJECT SORTER
var projectSorter = CRE8_Toolbox_v1.add("button", undefined, undefined, {name: "projectSorter"}); 
    projectSorter.text = "Project Sorter"; 
    projectSorter.preferredSize.width = 160;
    projectSorter.onClick = function()
    {
        function sortProject() 
        {
            app.beginUndoGroup("Project Sorter");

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
                if (item instanceof FolderItem) 
                {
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
            precompsFolder = getOrCreateFolder("_pre", compsFolder);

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

        // Run the function
        sortProject();
    }

// DELETE GUIDE LAYERS
var deleteGuideLayers = CRE8_Toolbox_v1.add("button", undefined, undefined, {name: "deleteGuideLayers"}); 
    deleteGuideLayers.text = "Delete Guide Layers"; 
    deleteGuideLayers.preferredSize.width = 160;
    deleteGuideLayers.onClick = function()
    {
        // Start undo group
        app.beginUndoGroup("Delete Guide Layers");

        // Get the selected items in the project panel
        var selectedItems = app.project.selection;
        
        // Loop through selected items
        for (var i = 0; i < selectedItems.length; i++) {
            var comp = selectedItems[i];
            
            // Check if the item is a composition
            if (comp instanceof CompItem) {
                // Loop through the layers in the composition
                for (var j = comp.numLayers; j >= 1; j--) {
                    var layer = comp.layer(j);
                    
                    // Check if the layer is a guide layer
                    if (layer.guideLayer) {
                        // Unlock the layer if it's locked
                        if (layer.locked) {
                            layer.locked = false;
                        }
                        
                        // Remove the guide layer
                        layer.remove();
                    }
                }
            }
        }

        // End undo group
        app.endUndoGroup();
    }

// CONSOLIDATE ASSETS
var consolidateAssets = CRE8_Toolbox_v1.add("button", undefined, undefined, {name: "consolidateAssets"}); 
    consolidateAssets.text = "Consolidate Assets"; 
    consolidateAssets.preferredSize.width = 160;
    consolidateAssets.onClick = function()
    {
        // Ensure a project is open
        if (app.project !== null) {
            // Start an undo group
            app.beginUndoGroup("Replace Precomps");

            // Get the currently selected items in the project panel
            var selectedItems = app.project.selection;

            if (selectedItems.length > 1) {
                // The first highlighted precomp
                var mainPrecomp = selectedItems[0];

                // Loop through the selected items starting from the second one
                for (var i = 1; i < selectedItems.length; i++) {
                    var itemToReplace = selectedItems[i];
                    replacePrecompInstances(mainPrecomp, itemToReplace);
                }
            } else {
                alert("Please select at least two precomps in the project panel.");
            }

            // End the undo group
            app.endUndoGroup();
        } else {
            alert("Please open a project first.");
        }

        // Function to replace all instances of a precomp with another precomp
        function replacePrecompInstances(newComp, oldComp) {
            // Iterate through all compositions in the project
            for (var i = 1; i <= app.project.numItems; i++) {
                var comp = app.project.item(i);

                if (comp instanceof CompItem) {
                    // Iterate through all layers in the composition
                    for (var j = 1; j <= comp.numLayers; j++) {
                        var layer = comp.layer(j);

                        // Check if the layer is a precomp and matches the old precomp
                        if (layer.source === oldComp) {
                            // Replace the layer source with the new precomp
                            layer.replaceSource(newComp, false);
                        }
                    }
                }
            }
        }
    } 

// PROJECT LABEL COLOR
var projectLabelColor = CRE8_Toolbox_v1.add("button", undefined, undefined, {name: "projectLabelColor"}); 
    projectLabelColor.text = "Project Label Color"; 
    projectLabelColor.preferredSize.width = 160;
    projectLabelColor.onClick = function() 
        {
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
    };


// GROUP1
var group1 = CRE8_Toolbox_v1.add("group", undefined, {name: "group1"}); 
    group1.orientation = "row"; 
    group1.alignChildren = ["left","center"]; 
    group1.spacing = 10; 
    group1.margins = 0; 

var x_namer = group1.add("button", undefined, undefined, {name: "x_namer"}); 
    x_namer.text = "x_"; 
    x_namer.preferredSize.width = 75; 

var p_namer = group1.add("button", undefined, undefined, {name: "p_namer"}); 
    p_namer.text = "p_"; 
    p_namer.preferredSize.width = 75; 

// TXT & TXTLS
var txt_txtls = CRE8_Toolbox_v1.add("button", undefined, undefined, {name: "txt_txtls"}); 
    txt_txtls.text = "txt & txtls"; 
    txt_txtls.preferredSize.width = 160;
    txt_txtls.onClick = function()
    {
        var selectedItems = app.project.selection;

        if (selectedItems.length === 0) {
            alert("Please select one or more comps in the Project panel.");
        } else {
            app.beginUndoGroup("Duplicate Comps with _txt and _txtls");

            for (var i = 0; i < selectedItems.length; i++) {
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

CRE8_Toolbox_v1.layout.layout(true);
CRE8_Toolbox_v1.layout.resize();
CRE8_Toolbox_v1.onResizing = CRE8_Toolbox_v1.onResize = function () { this.layout.resize(); }

if ( CRE8_Toolbox_v1 instanceof Window ) CRE8_Toolbox_v1.show();

/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":5,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":"CRE8_Toolbox_v1","windowType":"Palette","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":true},"text":"CRE8 Toolbox v0.0.1","preferredSize":[185,230],"margins":10,"orientation":"column","spacing":10,"alignChildren":["center","top"]}},"item-5":{"id":5,"type":"Button","parentId":21,"style":{"enabled":true,"varName":"fx_namer","text":"x_","justify":"center","preferredSize":[75,0],"alignment":null,"helpTip":null}},"item-7":{"id":7,"type":"Button","parentId":21,"style":{"enabled":true,"varName":"p_namer","text":"p_","justify":"center","preferredSize":[75,0],"alignment":null,"helpTip":null}},"item-16":{"id":16,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"projectSorter","text":"Project Sorter","justify":"center","preferredSize":[160,0],"alignment":null,"helpTip":null}},"item-17":{"id":17,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"deleteGuideLayers","text":"Delete Guide Layers","justify":"center","preferredSize":[160,0],"alignment":null,"helpTip":null}},"item-18":{"id":18,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"consolidateAssets","text":"Consolidate Assets","justify":"center","preferredSize":[160,0],"alignment":null,"helpTip":null}},"item-19":{"id":19,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"txt_txtls","text":"txt & txtls","justify":"center","preferredSize":[160,0],"alignment":null,"helpTip":null}},"item-20":{"id":20,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"projectLabelColor","text":"Project Label Color","justify":"center","preferredSize":[160,0],"alignment":null,"helpTip":null}},"item-21":{"id":21,"type":"Group","parentId":0,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}}},"order":[0,16,17,18,20,21,5,7,19],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":true,"itemReferenceList":"None"}}
*/ 