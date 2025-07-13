var panelGlobal = this;

/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":12,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":null,"windowType":"Dialog","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":false},"text":"JD_Toolbox_v003","preferredSize":[20,20],"margins":16,"orientation":"column","spacing":10,"alignChildren":["center","top"]}},"item-2":{"id":2,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"consolidatePrecomps","text":"Consolidate Precomps","justify":"center","preferredSize":[200,0],"alignment":null,"helpTip":"Replaces all instances of selected precomps with the first. Works with imported assets as well. Doesn't check that they're identical. "}},"item-3":{"id":3,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"duplicateReplaceSource","text":"Duplicate Source & Replace","justify":"center","preferredSize":[200,0],"alignment":null,"helpTip":"Duplicates source and replaces source of selected layers. Like a selective version of true comp duplicator. "}},"item-4":{"id":4,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"deleteGuides","text":"Delete Guide Layers","justify":"center","preferredSize":[200,0],"alignment":null,"helpTip":"Deletes guide layers in selected comps"}},"item-5":{"id":5,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"projectSorter","text":"Project Sorter","justify":"center","preferredSize":[200,0],"alignment":null,"helpTip":"Sorts projects"}},"item-6":{"id":6,"type":"Button","parentId":22,"style":{"enabled":true,"varName":"nullCtrl","text":"Null ctrl","justify":"center","preferredSize":[80,0],"alignment":null,"helpTip":"Creates a new null object and parents all selected layers it. "}},"item-7":{"id":7,"type":"Button","parentId":21,"style":{"enabled":true,"varName":"precompLayerNamer","text":"Precomp","justify":"center","preferredSize":[80,0],"alignment":null,"helpTip":"Renames source name to match layer name"}},"item-9":{"id":9,"type":"Button","parentId":21,"style":{"enabled":true,"varName":"preNamer","text":"pre_","justify":"center","preferredSize":[55,0],"alignment":null,"helpTip":"adds \"_pre\" to source name"}},"item-11":{"id":11,"type":"Button","parentId":21,"style":{"enabled":true,"varName":"layerNamerFX","text":"FX","justify":"center","preferredSize":[45,0],"alignment":null,"helpTip":"Renames selected layers to list of effects (usually for adj layers)"}},"item-12":{"id":12,"type":"Button","parentId":22,"style":{"enabled":true,"varName":"maskSplitter","text":"Mask Splitter","justify":"center","preferredSize":[110,0],"alignment":null,"helpTip":"Splits selected layer with multiple masks into individual layers for each mask. Doesn't discern btwn add/subtract masks. "}},"item-13":{"id":13,"type":"StaticText","parentId":0,"style":{"enabled":true,"varName":"layerXKeyframes","creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Layer X Keyframes","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-14":{"id":14,"type":"Group","parentId":0,"style":{"enabled":true,"varName":"layerXKeyframesGroup","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-15":{"id":15,"type":"Button","parentId":14,"style":{"enabled":true,"varName":"inKeyframes","text":"In","justify":"center","preferredSize":[45,0],"alignment":null,"helpTip":"Adjusts layer in to first keyframe."}},"item-16":{"id":16,"type":"Button","parentId":14,"style":{"enabled":true,"varName":"OutKeyframes","text":"Out","justify":"center","preferredSize":[55,0],"alignment":null,"helpTip":"Adjusts layer out to last keyframe."}},"item-17":{"id":17,"type":"Button","parentId":14,"style":{"enabled":true,"varName":"inOutKeyframes","text":"In/Out","justify":"center","preferredSize":[80,0],"alignment":null,"helpTip":"Adjusts layer in and out to first and last keyframes."}},"item-19":{"id":19,"type":"StaticText","parentId":0,"style":{"enabled":true,"varName":"projectCleanUp","creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Project Clean Up","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":""}},"item-20":{"id":20,"type":"StaticText","parentId":0,"style":{"enabled":true,"varName":"layerNamer","creationProps":{"truncate":"none","multiline":false,"scrolling":false},"softWrap":false,"text":"Layer Namer","justify":"left","preferredSize":[0,0],"alignment":null,"helpTip":null}},"item-21":{"id":21,"type":"Group","parentId":0,"style":{"enabled":true,"varName":"layerNameGroup","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-22":{"id":22,"type":"Group","parentId":0,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}}},"order":[0,3,22,6,12,13,14,15,17,16,20,21,11,7,9,19,5,4,2],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":true,"itemReferenceList":"None"}}
*/ 

// DIALOG
// ======
var dialog = (panelGlobal instanceof Panel) ? panelGlobal : new Window("palette"); 
    if ( !(panelGlobal instanceof Panel) ) dialog.text = "JD_Toolbox_v003"; 
    dialog.preferredSize.width = 20; 
    dialog.preferredSize.height = 20; 
    dialog.orientation = "column"; 
    dialog.alignChildren = ["center","top"]; 
    dialog.spacing = 10; 
    dialog.margins = 16; 

var duplicateReplaceSource = dialog.add("button", undefined, undefined, {name: "duplicateReplaceSource"}); 
    duplicateReplaceSource.helpTip = "Duplicates source and replaces source of selected layers. Like a selective version of true comp duplicator. "; 
    duplicateReplaceSource.text = "Duplicate Source & Replace"; 
    duplicateReplaceSource.preferredSize.width = 200; 

// GROUP1
// ======
var group1 = dialog.add("group", undefined, {name: "group1"}); 
    group1.orientation = "row"; 
    group1.alignChildren = ["left","center"]; 
    group1.spacing = 10; 
    group1.margins = 0; 

var nullCtrl = group1.add("button", undefined, undefined, {name: "nullCtrl"}); 
    nullCtrl.helpTip = "Creates a new null object and parents all selected layers it. "; 
    nullCtrl.text = "Null ctrl"; 
    nullCtrl.preferredSize.width = 80; 

var maskSplitter = group1.add("button", undefined, undefined, {name: "maskSplitter"}); 
    maskSplitter.helpTip = "Splits selected layer with multiple masks into individual layers for each mask. Doesn't discern btwn add/subtract masks. "; 
    maskSplitter.text = "Mask Splitter"; 
    maskSplitter.preferredSize.width = 110; 

// DIALOG
// ======
var layerXKeyframes = dialog.add("statictext", undefined, undefined, {name: "layerXKeyframes"}); 
    layerXKeyframes.text = "Layer X Keyframes"; 

// LAYERXKEYFRAMESGROUP
// ====================
var layerXKeyframesGroup = dialog.add("group", undefined, {name: "layerXKeyframesGroup"}); 
    layerXKeyframesGroup.orientation = "row"; 
    layerXKeyframesGroup.alignChildren = ["left","center"]; 
    layerXKeyframesGroup.spacing = 10; 
    layerXKeyframesGroup.margins = 0; 

var inKeyframes = layerXKeyframesGroup.add("button", undefined, undefined, {name: "inKeyframes"}); 
    inKeyframes.helpTip = "Adjusts layer in to first keyframe."; 
    inKeyframes.text = "In"; 
    inKeyframes.preferredSize.width = 45; 

var inOutKeyframes = layerXKeyframesGroup.add("button", undefined, undefined, {name: "inOutKeyframes"}); 
    inOutKeyframes.helpTip = "Adjusts layer in and out to first and last keyframes."; 
    inOutKeyframes.text = "In/Out"; 
    inOutKeyframes.preferredSize.width = 80; 

var OutKeyframes = layerXKeyframesGroup.add("button", undefined, undefined, {name: "OutKeyframes"}); 
    OutKeyframes.helpTip = "Adjusts layer out to last keyframe."; 
    OutKeyframes.text = "Out"; 
    OutKeyframes.preferredSize.width = 55; 

// DIALOG
// ======
var layerNamer = dialog.add("statictext", undefined, undefined, {name: "layerNamer"}); 
    layerNamer.text = "Layer Namer"; 

// LAYERNAMEGROUP
// ==============
var layerNameGroup = dialog.add("group", undefined, {name: "layerNameGroup"}); 
    layerNameGroup.orientation = "row"; 
    layerNameGroup.alignChildren = ["left","center"]; 
    layerNameGroup.spacing = 10; 
    layerNameGroup.margins = 0; 

var layerNamerFX = layerNameGroup.add("button", undefined, undefined, {name: "layerNamerFX"}); 
    layerNamerFX.helpTip = "Renames selected layers to list of effects (usually for adj layers)"; 
    layerNamerFX.text = "FX"; 
    layerNamerFX.preferredSize.width = 45; 

var precompLayerNamer = layerNameGroup.add("button", undefined, undefined, {name: "precompLayerNamer"}); 
    precompLayerNamer.helpTip = "Renames source name to match layer name"; 
    precompLayerNamer.text = "Precomp"; 
    precompLayerNamer.preferredSize.width = 80; 

var preNamer = layerNameGroup.add("button", undefined, undefined, {name: "preNamer"}); 
    preNamer.helpTip = "adds \u0022_pre\u0022 to source name"; 
    preNamer.text = "pre_"; 
    preNamer.preferredSize.width = 55; 

// DIALOG
// ======
var projectCleanUp = dialog.add("statictext", undefined, undefined, {name: "projectCleanUp"}); 
    projectCleanUp.text = "Project Clean Up"; 

var projectSorter = dialog.add("button", undefined, undefined, {name: "projectSorter"}); 
    projectSorter.helpTip = "Sorts projects"; 
    projectSorter.text = "Project Sorter"; 
    projectSorter.preferredSize.width = 200; 

var deleteGuides = dialog.add("button", undefined, undefined, {name: "deleteGuides"}); 
    deleteGuides.helpTip = "Deletes guide layers in selected comps"; 
    deleteGuides.text = "Delete Guide Layers"; 
    deleteGuides.preferredSize.width = 200; 

var consolidatePrecomps = dialog.add("button", undefined, undefined, {name: "consolidatePrecomps"}); 
    consolidatePrecomps.helpTip = "Replaces all instances of selected precomps with the first. Works with imported assets as well. Doesn't check that they're identical. "; 
    consolidatePrecomps.text = "Consolidate Precomps"; 
    consolidatePrecomps.preferredSize.width = 200; 

dialog.layout.layout(true);
dialog.layout.resize();
dialog.onResizing = dialog.onResize = function () { this.layout.resize(); }

if ( dialog instanceof Window ) dialog.show();




// Duplicate Source & Replace
duplicateReplaceSource.onClick = function()
{
    // Ensure something is selected
    if (app.project.activeItem == null || !(app.project.activeItem instanceof CompItem)) {
        alert("Please select some layers in a composition.");
        return;
    }

    var comp = app.project.activeItem;
    var selectedLayers = comp.selectedLayers;

    if (selectedLayers.length === 0) {
        alert("Please select at least one layer.");
        return;
    }

    app.beginUndoGroup("Duplicate and Replace Selected Layers");

    // Keep track of already duplicated sources
    var duplicatedSources = {};

    // Loop through the selected layers
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];
        var source = layer.source;

        // Only process layers with a source (AVLayer)
        if (source != null) {
            var sourceId = source.id;

            // Check if we have already duplicated this source
            if (!duplicatedSources[sourceId]) {
                // Duplicate the source in the project panel
                var duplicatedSource = source.duplicate();
                
                // Store the duplicated source reference
                duplicatedSources[sourceId] = duplicatedSource;
            }

            // Replace the layer's source with the duplicated source
            layer.replaceSource(duplicatedSources[sourceId], false);
        }
    }

    app.endUndoGroup();
};
// Null Ctrl
nullCtrl.onClick = function()
    { 
        app.beginUndoGroup("Create Null and Parent Layers");
        // Ensure something is selected
    if (app.project.activeItem && app.project.activeItem.selectedLayers.length > 0) {
       

        var comp = app.project.activeItem; // Get the active composition
        var selectedLayers = comp.selectedLayers; // Get the selected layers
        var smallestIndex = Math.min.apply(null, selectedLayers.map(function(layer) { return layer.index; })); // Find smallest index

        // Create a new null object
        var nullLayer = comp.layers.addNull();
        nullLayer.name = "ctrl"; // Rename it to "ctrl"
        nullLayer.moveBefore(comp.layer(smallestIndex + 1)); // Move it to one index after the smallest selected layer

        // Parent all selected layers to the new null object
        for (var i = 0; i < selectedLayers.length; i++) {
            selectedLayers[i].parent = nullLayer;
        }

        app.endUndoGroup();
    } 
    else {alert("Please select at least one layer.");}
    }
// Mask Splitter
maskSplitter.onClick = function () {
        var comp = app.project.activeItem;

        if (!(comp instanceof CompItem)) {
            alert("Please select a composition.");
            return;
        }

        if (comp.selectedLayers.length === 0) {
            alert("Please select a layer with masks.");
            return;
        }

        app.beginUndoGroup("Split Layer by Masks");

        var selectedLayer = comp.selectedLayers[0];
        var maskProps = selectedLayer.property("ADBE Mask Parade");

        if (!maskProps || maskProps.numProperties === 0) {
            alert("The selected layer has no masks.");
            app.endUndoGroup();
            return;
        }

        // Create a null object
        var nullLayer = comp.layers.addNull();
        nullLayer.name = selectedLayer.name + " - Controller";

        // Match the null's position, scale, and rotation to the original layer
        nullLayer.transform.position.setValue(selectedLayer.transform.position.value);
        nullLayer.transform.anchorPoint.setValue(selectedLayer.transform.anchorPoint.value);
        nullLayer.transform.scale.setValue(selectedLayer.transform.scale.value);
        nullLayer.transform.rotation.setValue(selectedLayer.transform.rotation.value);

        // Parent new layers to this null
        for (var i = maskProps.numProperties; i >= 1; i--) {
            var mask = maskProps.property(i);

            // Duplicate the layer
            var newLayer = selectedLayer.duplicate();

            // Remove all other masks from the duplicated layer
            for (var j = maskProps.numProperties; j >= 1; j--) {
                if (j !== i) {
                    newLayer.property("ADBE Mask Parade").property(j).remove();
                }
            }

            // Rename the new layer to match the mask name
            newLayer.name = mask.name;

            // Parent the new layer to the null
            newLayer.parent = nullLayer;
        }

        // Delete the original layer
        selectedLayer.remove();

        app.endUndoGroup();
    }



// Layer X Keyframes
// In
inKeyframes.onClick = function () {
    app.beginUndoGroup("Adjust Layer In Point");

    var comp = app.project.activeItem;

    // Ensure the active item is a composition
    if (comp === null || !(comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    // Get selected layers
    var selectedLayers = comp.selectedLayers;

    // Ensure at least one layer is selected
    if (selectedLayers.length === 0) {
        alert("Please select at least one layer.");
        return;
    }

    // Recursive function to find the earliest keyframe time in a property group
    function findFirstKeyTime(propertyGroup) {
        var firstKeyTime = null;

        if (propertyGroup.numProperties === undefined) {
            return firstKeyTime;
        }

        for (var i = 1; i <= propertyGroup.numProperties; i++) {
            var property = propertyGroup.property(i);

            if (property.propertyType === PropertyType.PROPERTY) {
                // If property has keyframes
                if (property.numKeys > 0) {
                    var keyTime = property.keyTime(1); // First keyframe
                    if (firstKeyTime === null || keyTime < firstKeyTime) {
                        firstKeyTime = keyTime;
                    }
                }
            } else if (property.propertyType === PropertyType.INDEXED_GROUP || property.propertyType === PropertyType.NAMED_GROUP) {
                // Recursively check properties within groups
                var nestedFirstKeyTime = findFirstKeyTime(property);
                if (nestedFirstKeyTime !== null && (firstKeyTime === null || nestedFirstKeyTime < firstKeyTime)) {
                    firstKeyTime = nestedFirstKeyTime;
                }
            }
        }

        return firstKeyTime;
    }

    // Iterate through each selected layer
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];

        // Find the earliest keyframe time
        var firstKeyTime = findFirstKeyTime(layer);

        // Adjust layer in point if a keyframe exists
        if (firstKeyTime !== null) {
            layer.inPoint = firstKeyTime;
        }
    }

    app.endUndoGroup();
};
// In/Out
inOutKeyframes.onClick = function () {
    app.beginUndoGroup("Adjust Layer In/Out Points");

    var comp = app.project.activeItem;

    // Ensure the active item is a composition
    if (comp === null || !(comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    // Get selected layers
    var selectedLayers = comp.selectedLayers;

    // Ensure at least one layer is selected
    if (selectedLayers.length === 0) {
        alert("Please select at least one layer.");
        return;
    }

    // Recursive function to find keyframe times in a property group
    function findKeyframeTimes(propertyGroup, keyTimes) {
        if (propertyGroup.numProperties === undefined) {
            return;
        }

        for (var i = 1; i <= propertyGroup.numProperties; i++) {
            var property = propertyGroup.property(i);

            if (property.propertyType === PropertyType.PROPERTY) {
                // If property has keyframes
                if (property.numKeys > 0) {
                    keyTimes.push(property.keyTime(1)); // First keyframe
                    keyTimes.push(property.keyTime(property.numKeys)); // Last keyframe
                }
            } else if (property.propertyType === PropertyType.INDEXED_GROUP || property.propertyType === PropertyType.NAMED_GROUP) {
                // Recursively check properties within groups
                findKeyframeTimes(property, keyTimes);
            }
        }
    }

    // Iterate through each selected layer
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];
        var keyTimes = [];

        // Collect all keyframe times
        findKeyframeTimes(layer, keyTimes);

        if (keyTimes.length > 0) {
            // Find earliest and latest keyframe times
            var firstKeyTime = Math.min.apply(null, keyTimes);
            var lastKeyTime = Math.max.apply(null, keyTimes);

            // Adjust layer in/out points
            layer.inPoint = firstKeyTime;
            layer.outPoint = lastKeyTime;
        }
    }

    app.endUndoGroup();
};
// Out
OutKeyframes.onClick = function () {
    app.beginUndoGroup("Adjust Layer Out Point");

    var comp = app.project.activeItem;

    // Ensure the active item is a composition
    if (comp === null || !(comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    // Get selected layers
    var selectedLayers = comp.selectedLayers;

    // Ensure at least one layer is selected
    if (selectedLayers.length === 0) {
        alert("Please select at least one layers.");
        return;
    }

    // Recursive function to find the latest keyframe time in a property group
    function findLastKeyTime(propertyGroup) {
        var lastKeyTime = null;

        if (propertyGroup.numProperties === undefined) {
            return lastKeyTime;
        }

        for (var i = 1; i <= propertyGroup.numProperties; i++) {
            var property = propertyGroup.property(i);

            if (property.propertyType === PropertyType.PROPERTY) {
                // If property has keyframes
                if (property.numKeys > 0) {
                    var keyTime = property.keyTime(property.numKeys); // Last keyframe
                    if (lastKeyTime === null || keyTime > lastKeyTime) {
                        lastKeyTime = keyTime;
                    }
                }
            } else if (property.propertyType === PropertyType.INDEXED_GROUP || property.propertyType === PropertyType.NAMED_GROUP) {
                // Recursively check properties within groups
                var nestedLastKeyTime = findLastKeyTime(property);
                if (nestedLastKeyTime !== null && (lastKeyTime === null || nestedLastKeyTime > lastKeyTime)) {
                    lastKeyTime = nestedLastKeyTime;
                }
            }
        }

        return lastKeyTime;
    }

    // Iterate through each selected layer
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];

        // Find the latest keyframe time
        var lastKeyTime = findLastKeyTime(layer);

        // Adjust layer out point if a keyframe exists
        if (lastKeyTime !== null) {
            layer.outPoint = lastKeyTime;
        }
    }

    app.endUndoGroup();
};


// Layer Namer
// Layer Namer Effects
layerNamerFX.onClick = function () {
    // Get the active composition
    var comp = app.project.activeItem;

    // Check if the active item is a composition
    if (!(comp && comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    // Get the selected layers
    var selectedLayers = comp.selectedLayers;

    // Check if layers are selected
    if (selectedLayers.length === 0) {
        alert("No layers selected. Please select layers.");
        return;
    }

    // Start undo group for better undo management
    app.beginUndoGroup("Rename Layers");

    var errors = [];

    // Loop through selected layers
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];

        // Check if the layer has effects
        if (layer.property("Effects").numProperties === 0) {
            errors.push("Layer " + layer.name + " has no effects applied.");
            continue;
        }

        // Gather effect names
        var effectNames = [];
        for (var j = 1; j <= layer.property("Effects").numProperties; j++) {
            effectNames.push(layer.property("Effects").property(j).name);
        }

        // Rename the layer based on effects
        layer.name = effectNames.join(", ");
    }

    app.endUndoGroup();

    // Display errors, if any
    if (errors.length > 0) {
        alert("Some issues were found:\n\n" + errors.join("\n"));
    }
};
// Precomp Layer Namer
precompLayerNamer.onClick = function () {
    // Get the active composition
    var comp = app.project.activeItem;

    // Check if there is an active composition
    if (!(comp && comp instanceof CompItem)) {
        alert("Please select a composition and a layer to run this script.");
        return;
    }

    // Check if a layer is selected
    if (comp.selectedLayers.length === 0) {
        alert("Please select at least one layer.");
        return;
    }

    app.beginUndoGroup("Copy Layer Name to Source Name");

    var sourceNameMap = {}; // To track sources and their associated layer names

    for (var i = 0; i < comp.selectedLayers.length; i++) {
        var layer = comp.selectedLayers[i];

        // Check if the layer has a source that supports renaming
        if (layer.source && (layer.source instanceof FootageItem || layer.source instanceof CompItem)) {
            var source = layer.source;

            // Check if the source is already in the map
            if (source.id in sourceNameMap) {
                if (sourceNameMap[source.id] !== layer.name) {
                    alert(
                        "Conflict detected: Layer \"" + layer.name + "\" and Layer \"" + sourceNameMap[source.id] + "\" reference the same source but have different names."
                    );
                    continue;
                }
            } else {
                // Add the source and layer name to the map
                sourceNameMap[source.id] = layer.name;
            }

            try {
                source.name = layer.name;
            } catch (e) {
                alert("Could not rename source for layer: " + layer.name);
            }
        } else {
            alert("Layer \"" + layer.name + "\" does not have a renameable source.");
        }
    }

    app.endUndoGroup();
};
// pre_Namer
preNamer.onClick = function() {
    // Begin undo group to make changes reversible
    app.beginUndoGroup("Add 'pre_' to selected comps");

    // Get the selected items in the Project panel
    var selectedItems = app.project.selection;

    for (var i = 0; i < selectedItems.length; i++) {
        var item = selectedItems[i];

        // Check if the item is a composition
        if (item instanceof CompItem) {
            // Check if the name doesn't start with "x_", "p_", or "pre_"
            if (!/^x_|^p_|^pre_/.test(item.name)) {
                item.name = "pre_" + item.name; // Add "pre_" to the beginning of the name
            }
        }
    }

    // End undo group
    app.endUndoGroup();
};


// Project Clean Up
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
// Delete Guide Layers
deleteGuideLayers.onClick = function()
{
    // Ensure there is an active project
    if (app.project === null) {
        alert("No project open!");
        return;
    }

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
// Consolidate Precomps
consolidatePrecomps.onClick = function()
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