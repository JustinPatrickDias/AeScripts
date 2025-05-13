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
    organizeProject();
}
