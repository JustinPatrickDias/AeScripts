/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":0,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":"JD_Toolbox_v008","windowType":"Palette","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":true},"text":"JD TOOLBOX v0.0.09","preferredSize":[265,460],"margins":16,"orientation":"column","spacing":10,"alignChildren":["center","top"]}},"item-1":{"id":1,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"duplicateReplaceSource","text":"duplicate & replace","justify":"center","preferredSize":[210,0],"alignment":null,"helpTip":null}},"item-2":{"id":2,"type":"Button","parentId":19,"style":{"enabled":true,"varName":"nullCtrl","text":"null ctrl","justify":"center","preferredSize":[95,0],"alignment":null,"helpTip":null}},"item-4":{"id":4,"type":"Panel","parentId":0,"style":{"enabled":true,"varName":"Name","creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"NAME","preferredSize":[230,0],"margins":10,"orientation":"row","spacing":10,"alignChildren":["center","top"],"alignment":null}},"item-5":{"id":5,"type":"Button","parentId":4,"style":{"enabled":true,"varName":"fx_namer","text":"FX","justify":"center","preferredSize":[50,0],"alignment":null,"helpTip":null}},"item-6":{"id":6,"type":"Button","parentId":4,"style":{"enabled":true,"varName":"precomp_namer","text":"precomp","justify":"center","preferredSize":[85,0],"alignment":null,"helpTip":null}},"item-7":{"id":7,"type":"Button","parentId":4,"style":{"enabled":true,"varName":"p_namer","text":"p_","justify":"center","preferredSize":[50,0],"alignment":null,"helpTip":null}},"item-8":{"id":8,"type":"Panel","parentId":0,"style":{"enabled":true,"varName":"LayerKeyframe","creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"LAYER IN/OUT X KEYFRAME","preferredSize":[230,0],"margins":10,"orientation":"row","spacing":10,"alignChildren":["center","top"],"alignment":null}},"item-9":{"id":9,"type":"Button","parentId":8,"style":{"enabled":true,"varName":"layerKeyframeIn","text":"in","justify":"center","preferredSize":[50,0],"alignment":null,"helpTip":null}},"item-10":{"id":10,"type":"Button","parentId":8,"style":{"enabled":true,"varName":"layerKeyframeInOut","text":"in/out","justify":"center","preferredSize":[85,0],"alignment":null,"helpTip":null}},"item-11":{"id":11,"type":"Button","parentId":8,"style":{"enabled":true,"varName":"layerKeyframeOut","text":"out","justify":"center","preferredSize":[50,0],"alignment":null,"helpTip":null}},"item-12":{"id":12,"type":"Panel","parentId":0,"style":{"enabled":true,"varName":"precompInOutWorkArea","creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"WORK AREA X IN/OUT","preferredSize":[230,0],"margins":10,"orientation":"column","spacing":10,"alignChildren":["center","top"],"alignment":null}},"item-13":{"id":13,"type":"Button","parentId":12,"style":{"enabled":true,"varName":"inOutWorkArea","text":"in/out > work area","justify":"center","preferredSize":[210,0],"alignment":null,"helpTip":null}},"item-14":{"id":14,"type":"Button","parentId":12,"style":{"enabled":true,"varName":"workAreaInOut","text":"work area > in/out","justify":"center","preferredSize":[210,0],"alignment":null,"helpTip":null}},"item-15":{"id":15,"type":"Panel","parentId":0,"style":{"enabled":true,"varName":"projectCleanUp","creationProps":{"borderStyle":"etched","su1PanelCoordinates":false},"text":"PROJECT CLEAN UP","preferredSize":[230,0],"margins":10,"orientation":"column","spacing":10,"alignChildren":["center","top"],"alignment":null}},"item-16":{"id":16,"type":"Button","parentId":15,"style":{"enabled":true,"varName":"projectSorter","text":"project sorter","justify":"center","preferredSize":[210,0],"alignment":null,"helpTip":null}},"item-17":{"id":17,"type":"Button","parentId":15,"style":{"enabled":true,"varName":"deleteGuideLayers","text":"delete guide layers","justify":"center","preferredSize":[210,0],"alignment":null,"helpTip":null}},"item-18":{"id":18,"type":"Button","parentId":15,"style":{"enabled":true,"varName":"consolidate","text":"consolidate","justify":"center","preferredSize":[210,0],"alignment":null,"helpTip":null}},"item-19":{"id":19,"type":"Group","parentId":0,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"row","spacing":10,"alignChildren":["left","center"],"alignment":null}},"item-20":{"id":20,"type":"Button","parentId":19,"style":{"enabled":true,"varName":"maskSplitter","text":"mask splitter","justify":"center","preferredSize":[105,0],"alignment":null,"helpTip":null}}},"order":[0,1,19,2,20,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":true,"itemReferenceList":"None"}}
*/ 

// JD_TOOLBOX_V008
var panelGlobal = this;
var JD_Toolbox_v008 = (panelGlobal instanceof Panel) ? panelGlobal : new Window("palette", undefined, undefined, {resizeable: true}); 
    if ( !(panelGlobal instanceof Panel) ) JD_Toolbox_v008.text = "JD TOOLBOX v0.0.09"; 
    JD_Toolbox_v008.preferredSize.width = 265; 
    JD_Toolbox_v008.preferredSize.height = 460; 
    JD_Toolbox_v008.orientation = "column"; 
    JD_Toolbox_v008.alignChildren = ["center","top"]; 
    JD_Toolbox_v008.spacing = 10; 
    JD_Toolbox_v008.margins = 16; 

// Duplicate & Replace Source
var duplicateReplaceSource = JD_Toolbox_v008.add("button", undefined, undefined, {name: "duplicateReplaceSource"}); 
    duplicateReplaceSource.text = "duplicate & replace"; 
    duplicateReplaceSource.preferredSize.width = 210;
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

// GROUP1
var group1 = JD_Toolbox_v008.add("group", undefined, {name: "group1"}); 
    group1.orientation = "row"; 
    group1.alignChildren = ["left","center"]; 
    group1.spacing = 10; 
    group1.margins = 0; 

// Null Ctrl
var nullCtrl = group1.add("button", undefined, undefined, {name: "nullCtrl"}); 
nullCtrl.text = "null ctrl";
nullCtrl.preferredSize.width = 95;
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
var maskSplitter = group1.add("button", undefined, undefined, {name: "maskSplitter"}); 
    maskSplitter.text = "mask splitter"; 
    maskSplitter.preferredSize.width = 105; 
maskSplitter.onClick = function() {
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

// GROUP - NAME
var Name = JD_Toolbox_v008.add("panel", undefined, undefined, {name: "Name"}); 
    Name.text = "NAME"; 
    Name.preferredSize.width = 230; 
    Name.orientation = "row"; 
    Name.alignChildren = ["center","top"]; 
    Name.spacing = 10; 
    Name.margins = 10; 

// Layer Namer FX
var fx_namer = Name.add("button", undefined, undefined, {name: "fx_namer"}); 
    fx_namer.text = "FX"; 
    fx_namer.preferredSize.width = 50;   
fx_namer.onClick = function () {
    var comp = app.project.activeItem;

    // Check if the active item is a composition
    if (!(comp && comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    var selectedLayers = comp.selectedLayers;

    // Check if layers are selected
    if (selectedLayers.length === 0) {
        alert("No layers selected. Please select layers.");
        return;
    }

    app.beginUndoGroup("Adjustment Layer FX Namer");

    var errors = [];

    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];

        var effects = layer.property("Effects");

        // Check if the layer has effects
        if (effects.numProperties === 0) {
            errors.push("Layer " + layer.name + " has no effects applied.");
            continue;
        }

        // Gather effect names
        var effectNames = [];
        for (var j = 1; j <= effects.numProperties; j++) {
            effectNames.push(effects.property(j).name);
        }

        // Rename layer with FX_ prefix and effect names
        layer.name = "FX_" + effectNames.join(", ");

        // Set label color to Fuchsia (label index 13)
        layer.label = 13;
    }

    app.endUndoGroup();

    if (errors.length > 0) {
        alert("ERROR:\n\n" + errors.join("\n"));
    }
};

// Layer Namer Precomp
var precomp_namer = Name.add("button", undefined, undefined, {name: "precomp_namer"}); 
    precomp_namer.text = "precomp"; 
    precomp_namer.preferredSize.width = 85; 
   
precomp_namer.onClick = function () {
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

// Precomp Namer
var p_namer = Name.add("button", undefined, undefined, {name: "p_namer"}); 
    p_namer.text = "p_"; 
    p_namer.preferredSize.width = 50;
    
p_namer.onClick = function () {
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

// GROUP - LAYERKEYFRAME
var LayerKeyframe = JD_Toolbox_v008.add("panel", undefined, undefined, {name: "LayerKeyframe"}); 
    LayerKeyframe.text = "LAYER IN/OUT X KEYFRAME"; 
    LayerKeyframe.preferredSize.width = 230; 
    LayerKeyframe.orientation = "row"; 
    LayerKeyframe.alignChildren = ["center","top"]; 
    LayerKeyframe.spacing = 10; 
    LayerKeyframe.margins = 10; 

// Layer In X Keyframes
var layerKeyframeIn = LayerKeyframe.add("button", undefined, undefined, {name: "layerKeyframeIn"}); 
    layerKeyframeIn.text = "in"; 
    layerKeyframeIn.preferredSize.width = 50; 
layerKeyframeIn.onClick = function () {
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

// Layer In/Out X Keyframes
var layerKeyframeInOut = LayerKeyframe.add("button", undefined, undefined, {name: "layerKeyframeInOut"}); 
    layerKeyframeInOut.text = "in/out"; 
    layerKeyframeInOut.preferredSize.width = 85; 
layerKeyframeInOut.onClick = function () {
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

// Layer Out X Keyframes
var layerKeyframeOut = LayerKeyframe.add("button", undefined, undefined, {name: "layerKeyframeOut"}); 
    layerKeyframeOut.text = "out"; 
    layerKeyframeOut.preferredSize.width = 50; 
layerKeyframeOut.onClick = function () {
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

// GROUP - PRECOMPINOUTWORKAREA
var precompInOutWorkArea = JD_Toolbox_v008.add("panel", undefined, undefined, {name: "precompInOutWorkArea"}); 
    precompInOutWorkArea.text = "WORK AREA X IN/OUT"; 
    precompInOutWorkArea.preferredSize.width = 230; 
    precompInOutWorkArea.orientation = "column"; 
    precompInOutWorkArea.alignChildren = ["center","top"]; 
    precompInOutWorkArea.spacing = 10; 
    precompInOutWorkArea.margins = 10; 

// Precomp In/Out > Work Area
var inOutWorkArea = precompInOutWorkArea.add("button", undefined, undefined, {name: "inOutWorkArea"}); 
    inOutWorkArea.text = "in/out > work area"; 
    inOutWorkArea.preferredSize.width = 210; 
    inOutWorkArea.onClick = function ()
    {
        app.beginUndoGroup("Adjust Precomp Work Area for Selected Layers");

    // Ensure a composition is selected
    var activeComp = app.project.activeItem;
    if (!(activeComp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    // Ensure layers are selected
    var selectedLayers = activeComp.selectedLayers;
    if (selectedLayers.length === 0) {
        alert("Please select one or more precomp layers in the active composition.");
        return;
    }

    // To track precomps with different in/out points
    var precompInOutMap = {};

    // Iterate through all selected layers
    for (var i = 0; i < selectedLayers.length; i++) {
        var precompLayer = selectedLayers[i];

        // Check if the layer is a precomp
        if (!(precompLayer.source instanceof CompItem)) {
            alert("One of the selected layers is not a precomposition. Skipping it.");
            continue;
        }

        var precomp = precompLayer.source;

        // Check if time remapping is enabled for the precomp
        if (precompLayer.canApplyTimeRemapping) {
            alert("Error: Time remapping is enabled for one of the selected precomp layers. This is not supported.");
            app.endUndoGroup();
            return;
        }

        var layerInPoint = precompLayer.inPoint;
        var layerOutPoint = precompLayer.outPoint;

        // Check if the source precomp is already in the map
        if (!precompInOutMap.hasOwnProperty(precomp.name)) {
            // Add the first layer's in/out points to the map for this precomp
            precompInOutMap[precomp.name] = {
                source: precomp,
                inPoint: layerInPoint,
                outPoint: layerOutPoint
            };
        } else {
            // Check if this precomp has different in/out points
            var existing = precompInOutMap[precomp.name];
            if (existing.inPoint !== layerInPoint || existing.outPoint !== layerOutPoint) {
                alert("Error: The selected precomp layers reference the same precomp asset, but their in/out points are different.");
                app.endUndoGroup();
                return;
            }
        }

        // Now adjust the work area of the precomp to match the in/out points of this layer
        var workAreaStart = layerInPoint - precompLayer.startTime;
        var workAreaEnd = layerOutPoint - precompLayer.startTime;
        var workAreaDuration = workAreaEnd - workAreaStart;

        precomp.workAreaStart = workAreaStart;
        precomp.workAreaDuration = workAreaDuration;
    }

    app.endUndoGroup();
    };

// Precomp Work Area > In/Out
var workAreaInOut = precompInOutWorkArea.add("button", undefined, undefined, {name: "workAreaInOut"});
workAreaInOut.text = "work area > in/out";
workAreaInOut.preferredSize.width = 210; 
workAreaInOut.onClick = function () {
    app.beginUndoGroup("Adjust Precomp In/Out Points for Selected Layers");

    // Ensure a composition is selected
    var activeComp = app.project.activeItem;
    if (!(activeComp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    // Ensure layers are selected
    var selectedLayers = activeComp.selectedLayers;
    if (selectedLayers.length === 0) {
        alert("Please select one or more precomp layers in the active composition.");
        return;
    }

    // Iterate through all selected layers
    for (var i = 0; i < selectedLayers.length; i++) {
        var precompLayer = selectedLayers[i];

        // Check if the layer is a precomp
        if (!(precompLayer.source instanceof CompItem)) {
            alert("One of the selected layers is not a precomposition. Skipping it.");
            continue;
        }

        // Get the source precomp and its work area
        var precomp = precompLayer.source;
        var workAreaStart = precomp.workAreaStart;
        var workAreaEnd = workAreaStart + precomp.workAreaDuration;

        // Adjust the in and out points of the precomp layer in the outer comp
        var layerStartTime = precompLayer.startTime;
        precompLayer.inPoint = layerStartTime + workAreaStart;
        precompLayer.outPoint = layerStartTime + workAreaEnd;
    }

    app.endUndoGroup();
};

// GROUP - PROJECTCLEANUP
var projectCleanUp = JD_Toolbox_v008.add("panel", undefined, undefined, {name: "projectCleanUp"}); 
    projectCleanUp.text = "PROJECT CLEAN UP"; 
    projectCleanUp.preferredSize.width = 230; 
    projectCleanUp.orientation = "column"; 
    projectCleanUp.alignChildren = ["center","top"]; 
    projectCleanUp.spacing = 10; 
    projectCleanUp.margins = 10; 

// Project Sorter
var projectSorter = projectCleanUp.add("button", undefined, undefined, {name: "projectSorter"}); projectSorter.text = "project sorter"; projectSorter.preferredSize.width = 210;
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

// Delete Guides
var deleteGuideLayers = projectCleanUp.add("button", undefined, undefined, {name: "deleteGuideLayers"}); 
    deleteGuideLayers.text = "delete guide layers"; 
    deleteGuideLayers.preferredSize.width = 210;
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

// Consolidate
var consolidate = projectCleanUp.add("button", undefined, undefined, {name: "consolidate"}); 
    consolidate.text = "consolidate"; 
    consolidate.preferredSize.width = 210;
consolidate.onClick = function()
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

JD_Toolbox_v008.layout.layout(true);
JD_Toolbox_v008.layout.resize();
JD_Toolbox_v008.onResizing = JD_Toolbox_v008.onResize = function () { this.layout.resize(); }

if ( JD_Toolbox_v008 instanceof Window ) JD_Toolbox_v008.show();


























