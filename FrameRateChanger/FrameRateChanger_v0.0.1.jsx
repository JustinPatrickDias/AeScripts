var panelGlobal = this;

/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":0,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":"frameRateChanger","windowType":"Window","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":true,"resizeable":true},"text":"Frame Rate Changer","preferredSize":[0,0],"margins":8,"orientation":"column","spacing":8,"alignChildren":["center","top"]}},"item-1":{"id":1,"type":"Button","parentId":5,"style":{"enabled":true,"varName":"btn23976","text":"23.976","justify":"center","preferredSize":[75,0],"alignment":null,"helpTip":null}},"item-2":{"id":2,"type":"Button","parentId":5,"style":{"enabled":true,"varName":"btn24","text":"24","justify":"center","preferredSize":[50,0],"alignment":null,"helpTip":null}},"item-3":{"id":3,"type":"Button","parentId":6,"style":{"enabled":true,"varName":"btn2997","text":"29.97","justify":"center","preferredSize":[75,0],"alignment":null,"helpTip":null}},"item-4":{"id":4,"type":"Button","parentId":6,"style":{"enabled":true,"varName":"btn30","text":"30","justify":"center","preferredSize":[50,0],"alignment":null,"helpTip":null}},"item-5":{"id":5,"type":"Group","parentId":11,"style":{"enabled":true,"varName":"grp24","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":8,"alignChildren":["left","center"],"alignment":null}},"item-6":{"id":6,"type":"Group","parentId":11,"style":{"enabled":true,"varName":"grp30","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":8,"alignChildren":["left","center"],"alignment":null}},"item-7":{"id":7,"type":"Group","parentId":11,"style":{"enabled":true,"varName":"grp60","preferredSize":[0,0],"margins":0,"orientation":"row","spacing":8,"alignChildren":["left","center"],"alignment":null}},"item-8":{"id":8,"type":"Button","parentId":7,"style":{"enabled":true,"varName":"btn5994","text":"59.94","justify":"center","preferredSize":[75,0],"alignment":null,"helpTip":null}},"item-9":{"id":9,"type":"Button","parentId":7,"style":{"enabled":true,"varName":"btn60","text":"60","justify":"center","preferredSize":[50,0],"alignment":null,"helpTip":null}},"item-10":{"id":10,"type":"Button","parentId":11,"style":{"enabled":true,"varName":"btn25","text":"25","justify":"center","preferredSize":[50,0],"alignment":null,"helpTip":null}},"item-11":{"id":11,"type":"Group","parentId":0,"style":{"enabled":true,"varName":null,"preferredSize":[0,0],"margins":0,"orientation":"column","spacing":8,"alignChildren":["right","center"],"alignment":null}}},"order":[0,11,5,1,2,10,6,3,4,7,8,9],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":true,"itemReferenceList":"None"}}
*/ 

// FRAMERATECHANGER
// ================
var frameRateChanger = (panelGlobal instanceof Panel) ? panelGlobal : new Window("palette", undefined, undefined, {borderless: true, resizeable: true}); 
    if ( !(panelGlobal instanceof Panel) ) frameRateChanger.text = "Frame Rate Changer"; 
    frameRateChanger.orientation = "column"; 
    frameRateChanger.alignChildren = ["center","top"]; 
    frameRateChanger.spacing = 8; 
    frameRateChanger.margins = 8; 
    


// GROUP1
// ======
var group1 = frameRateChanger.add("group", undefined, {name: "group1"}); 
    group1.orientation = "column"; 
    group1.alignChildren = ["right","center"]; 
    group1.spacing = 8; 
    group1.margins = 0; 


// GRP24
// =====
var grp24 = group1.add("group", undefined, {name: "grp24"}); 
    grp24.orientation = "row"; 
    grp24.alignChildren = ["left","center"]; 
    grp24.spacing = 8; 
    grp24.margins = 0; 

var btn23976 = grp24.add("button", undefined, undefined, {name: "btn23976"}); 
    btn23976.text = "23.976"; 
    btn23976.preferredSize.width = 75; 

var btn24 = grp24.add("button", undefined, undefined, {name: "btn24"}); 
    btn24.text = "24"; 
    btn24.preferredSize.width = 50; 

// GROUP1
// ======
var btn25 = group1.add("button", undefined, undefined, {name: "btn25"}); 
    btn25.text = "25"; 
    btn25.preferredSize.width = 50; 

// GRP30
// =====
var grp30 = group1.add("group", undefined, {name: "grp30"}); 
    grp30.orientation = "row"; 
    grp30.alignChildren = ["left","center"]; 
    grp30.spacing = 8; 
    grp30.margins = 0; 

var btn2997 = grp30.add("button", undefined, undefined, {name: "btn2997"}); 
    btn2997.text = "29.97"; 
    btn2997.preferredSize.width = 75; 

var btn30 = grp30.add("button", undefined, undefined, {name: "btn30"}); 
    btn30.text = "30"; 
    btn30.preferredSize.width = 50; 

// GRP60
// =====
var grp60 = group1.add("group", undefined, {name: "grp60"}); 
    grp60.orientation = "row"; 
    grp60.alignChildren = ["left","center"]; 
    grp60.spacing = 8; 
    grp60.margins = 0; 

var btn5994 = grp60.add("button", undefined, undefined, {name: "btn5994"}); 
    btn5994.text = "59.94"; 
    btn5994.preferredSize.width = 75; 

var btn60 = grp60.add("button", undefined, undefined, {name: "btn60"}); 
    btn60.text = "60"; 
    btn60.preferredSize.width = 50;
    btn60.onClick 

frameRateChanger.layout.layout(true);
frameRateChanger.layout.resize();
frameRateChanger.onResizing = frameRateChanger.onResize = function () { this.layout.resize(); }

if ( frameRateChanger instanceof Window ) frameRateChanger.show();


btn23976.onClick = function() 
{
    var project = app.project;
    if (!project) 
    {
        alert("No project is open.");
        return;
    }
    app.beginUndoGroup("Change Frame Rate");
    var targetFrameRate = 23.976;
    var selectedItems = project.selection;
    if (selectedItems.length === 0) 
        {
            alert("No items are selected. Please select one or more compositions.");
            return;
        }
    var compCount = 0;
    for (var i = 0; i < selectedItems.length; i++) 
        {
            var item = selectedItems[i];
            // Check if the item is a composition
            if (item instanceof CompItem) 
            {
                item.frameRate = targetFrameRate;
                compCount++;
            }
        }
    if (compCount === 0) 
        {
            alert("No compositions were found in the selection.");
        } 
    else 
        {
            alert(compCount + " compositions have been updated to " + targetFrameRate + " fps.");
        }

    app.endUndoGroup();
}

btn24.onClick = function() 
{
    var project = app.project;
    if (!project) 
    {
        alert("No project is open.");
        return;
    }
    app.beginUndoGroup("Change Frame Rate");
    var targetFrameRate = 24;
    var selectedItems = project.selection;
    if (selectedItems.length === 0) 
        {
            alert("No items are selected. Please select one or more compositions.");
            return;
        }
    var compCount = 0;
    for (var i = 0; i < selectedItems.length; i++) 
        {
            var item = selectedItems[i];
            // Check if the item is a composition
            if (item instanceof CompItem) 
            {
                item.frameRate = targetFrameRate;
                compCount++;
            }
        }
    if (compCount === 0) 
        {
            alert("No compositions were found in the selection.");
        } 
    else 
        {
            alert(compCount + " compositions have been updated to " + targetFrameRate + " fps.");
        }

    app.endUndoGroup();
}

btn2997.onClick = function() 
{
    var project = app.project;
    if (!project) 
    {
        alert("No project is open.");
        return;
    }
    app.beginUndoGroup("Change Frame Rate");
    var targetFrameRate = 29.97;
    var selectedItems = project.selection;
    if (selectedItems.length === 0) 
        {
            alert("No items are selected. Please select one or more compositions.");
            return;
        }
    var compCount = 0;
    for (var i = 0; i < selectedItems.length; i++) 
        {
            var item = selectedItems[i];
            // Check if the item is a composition
            if (item instanceof CompItem) 
            {
                item.frameRate = targetFrameRate;
                compCount++;
            }
        }
    if (compCount === 0) 
        {
            alert("No compositions were found in the selection.");
        } 
    else 
        {
            alert(compCount + " compositions have been updated to " + targetFrameRate + " fps.");
        }

    app.endUndoGroup();
}

btn30.onClick = function() 
{
    var project = app.project;
    if (!project) 
    {
        alert("No project is open.");
        return;
    }
    app.beginUndoGroup("Change Frame Rate");
    var targetFrameRate = 30;
    var selectedItems = project.selection;
    if (selectedItems.length === 0) 
        {
            alert("No items are selected. Please select one or more compositions.");
            return;
        }
    var compCount = 0;
    for (var i = 0; i < selectedItems.length; i++) 
        {
            var item = selectedItems[i];
            // Check if the item is a composition
            if (item instanceof CompItem) 
            {
                item.frameRate = targetFrameRate;
                compCount++;
            }
        }
    if (compCount === 0) 
        {
            alert("No compositions were found in the selection.");
        } 
    else 
        {
            alert(compCount + " compositions have been updated to " + targetFrameRate + " fps.");
        }

    app.endUndoGroup();
}

btn25.onClick = function() 
{
    var project = app.project;
    if (!project) 
    {
        alert("No project is open.");
        return;
    }
    app.beginUndoGroup("Change Frame Rate");
    var targetFrameRate = 25;
    var selectedItems = project.selection;
    if (selectedItems.length === 0) 
        {
            alert("No items are selected. Please select one or more compositions.");
            return;
        }
    var compCount = 0;
    for (var i = 0; i < selectedItems.length; i++) 
        {
            var item = selectedItems[i];
            // Check if the item is a composition
            if (item instanceof CompItem) 
            {
                item.frameRate = targetFrameRate;
                compCount++;
            }
        }
    if (compCount === 0) 
        {
            alert("No compositions were found in the selection.");
        } 
    else 
        {
            alert(compCount + " compositions have been updated to " + targetFrameRate + " fps.");
        }

    app.endUndoGroup();
}

btn5994.onClick = function() 
{
    var project = app.project;
    if (!project) 
    {
        alert("No project is open.");
        return;
    }
    app.beginUndoGroup("Change Frame Rate");
    var targetFrameRate = 59.94;
    var selectedItems = project.selection;
    if (selectedItems.length === 0) 
        {
            alert("No items are selected. Please select one or more compositions.");
            return;
        }
    var compCount = 0;
    for (var i = 0; i < selectedItems.length; i++) 
        {
            var item = selectedItems[i];
            // Check if the item is a composition
            if (item instanceof CompItem) 
            {
                item.frameRate = targetFrameRate;
                compCount++;
            }
        }
    if (compCount === 0) 
        {
            alert("No compositions were found in the selection.");
        } 
    else 
        {
            alert(compCount + " compositions have been updated to " + targetFrameRate + " fps.");
        }

    app.endUndoGroup();
}

btn60.onClick = function() 
{
    var project = app.project;
    if (!project) 
    {
        alert("No project is open.");
        return;
    }
    app.beginUndoGroup("Change Frame Rate");
    var targetFrameRate = 60;
    var selectedItems = project.selection;
    if (selectedItems.length === 0) 
        {
            alert("No items are selected. Please select one or more compositions.");
            return;
        }
    var compCount = 0;
    for (var i = 0; i < selectedItems.length; i++) 
        {
            var item = selectedItems[i];
            // Check if the item is a composition
            if (item instanceof CompItem) 
            {
                item.frameRate = targetFrameRate;
                compCount++;
            }
        }
    if (compCount === 0) 
        {
            alert("No compositions were found in the selection.");
        } 
    else 
        {
            alert(compCount + " compositions have been updated to " + targetFrameRate + " fps.");
        }

    app.endUndoGroup();
}