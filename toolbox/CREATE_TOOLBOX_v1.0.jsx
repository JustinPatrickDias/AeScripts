
/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":16,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":"CREATE_TOOLBOX_v1","windowType":"Window","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":true},"text":"CREATE TOOLBOX v1.0","preferredSize":[185,130],"margins":16,"orientation":"column","spacing":10,"alignChildren":["fill","top"]}},"item-7":{"id":7,"type":"Button","parentId":18,"style":{"enabled":true,"varName":"p_namer","text":"p_","justify":"center","preferredSize":[70,0],"alignment":null,"helpTip":"adds \"p_\" to the beginning of all selected comps."}},"item-16":{"id":16,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"projectSorter","text":"project sorter","justify":"center","preferredSize":[150,0],"alignment":null,"helpTip":null}},"item-17":{"id":17,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"deleteGuideLayers","text":"delete guide layers","justify":"center","preferredSize":[150,0],"alignment":null,"helpTip":"deletes all guide layers with \"[CRE8]\" in the layer name in all selected comps"}},"item-18":{"id":18,"type":"Group","parentId":0,"style":{"enabled":true,"varName":"precompNamers","preferredSize":[150,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["center","center"],"alignment":null}},"item-19":{"id":19,"type":"Button","parentId":18,"style":{"enabled":true,"varName":"x_namer","text":"x_","justify":"center","preferredSize":[70,0],"alignment":null,"helpTip":"adds \"x_\" to the beginning of all selected comps."}}},"order":[0,16,17,18,7,19],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":false,"itemReferenceList":"None"}}
*/ 

// CREATE_TOOLBOX_V1
// =================
var CREATE_TOOLBOX_v1 = new Window("window", undefined, undefined, {resizeable: true}); 
    CREATE_TOOLBOX_v1.text = "CREATE TOOLBOX v1.0"; 
    CREATE_TOOLBOX_v1.preferredSize.width = 185; 
    CREATE_TOOLBOX_v1.preferredSize.height = 130; 
    CREATE_TOOLBOX_v1.orientation = "column"; 
    CREATE_TOOLBOX_v1.alignChildren = ["fill","top"]; 
    CREATE_TOOLBOX_v1.spacing = 10; 
    CREATE_TOOLBOX_v1.margins = 16; 

var projectSorter = CREATE_TOOLBOX_v1.add("button", undefined, undefined, {name: "projectSorter"}); 
    projectSorter.text = "project sorter"; 
    projectSorter.preferredSize.width = 150; 

var deleteGuideLayers = CREATE_TOOLBOX_v1.add("button", undefined, undefined, {name: "deleteGuideLayers"}); 
    deleteGuideLayers.helpTip = "deletes all guide layers with \u0022[CRE8]\u0022 in the layer name in all selected comps"; 
    deleteGuideLayers.text = "delete guide layers"; 
    deleteGuideLayers.preferredSize.width = 150; 

// PRECOMPNAMERS
// =============
var precompNamers = CREATE_TOOLBOX_v1.add("group", undefined, {name: "precompNamers"}); 
    precompNamers.preferredSize.width = 150; 
    precompNamers.orientation = "row"; 
    precompNamers.alignChildren = ["center","center"]; 
    precompNamers.spacing = 10; 
    precompNamers.margins = 0; 

var p_namer = precompNamers.add("button", undefined, undefined, {name: "p_namer"}); 
    p_namer.helpTip = "adds \u0022p_\u0022 to the beginning of all selected comps."; 
    p_namer.text = "p_"; 
    p_namer.preferredSize.width = 70; 

var x_namer = precompNamers.add("button", undefined, undefined, {name: "x_namer"}); 
    x_namer.helpTip = "adds \u0022x_\u0022 to the beginning of all selected comps."; 
    x_namer.text = "x_"; 
    x_namer.preferredSize.width = 70; 

CREATE_TOOLBOX_v1.show();

// Project Sorter
projectSorter.onClick = function()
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

    // Run the function



    
    organizeProject();
}


