var panelGlobal = this;

/*
Code for Import https://scriptui.joonas.me — (Triple click to select): 
{"activeId":0,"items":{"item-0":{"id":0,"type":"Dialog","parentId":false,"style":{"enabled":true,"varName":"CreateGuideLayerDeleter_v01","windowType":"Window","creationProps":{"su1PanelCoordinates":false,"maximizeButton":false,"minimizeButton":false,"independent":false,"closeButton":true,"borderless":false,"resizeable":true},"text":"CreateGuideLayerDeleter v1.0","preferredSize":[235,60],"margins":16,"orientation":"column","spacing":10,"alignChildren":["fill","top"]}},"item-16":{"id":16,"type":"Button","parentId":0,"style":{"enabled":true,"varName":"deleteCRE8guideLayers","text":"Delete Create Guide Layers","justify":"center","preferredSize":[205,0],"alignment":null,"helpTip":"deletes guide layers with \"[CRE8]\" for all selected comps"}}},"order":[0,16],"settings":{"importJSON":true,"indentSize":false,"cepExport":false,"includeCSSJS":true,"showDialog":true,"functionWrapper":false,"afterEffectsDockable":true,"itemReferenceList":"None"}}
*/ 

// CREATEGUIDELAYERDELETER_V01
// ===========================
var CreateGuideLayerDeleter_v01 = (panelGlobal instanceof Panel) ? panelGlobal : new Window("palette", undefined, undefined, {resizeable: true}); 
    if ( !(panelGlobal instanceof Panel) ) CreateGuideLayerDeleter_v01.text = "CreateGuideLayerDeleter v1.0"; 
    CreateGuideLayerDeleter_v01.preferredSize.width = 235; 
    CreateGuideLayerDeleter_v01.preferredSize.height = 60; 
    CreateGuideLayerDeleter_v01.orientation = "column"; 
    CreateGuideLayerDeleter_v01.alignChildren = ["fill","top"]; 
    CreateGuideLayerDeleter_v01.spacing = 10; 
    CreateGuideLayerDeleter_v01.margins = 16; 

var deleteCRE8guideLayers = CreateGuideLayerDeleter_v01.add("button", undefined, undefined, {name: "deleteCRE8guideLayers"}); 
    deleteCRE8guideLayers.helpTip = "deletes guide layers with \u0022[CRE8]\u0022 for all selected comps"; 
    deleteCRE8guideLayers.text = "Delete Create Guide Layers"; 
    deleteCRE8guideLayers.preferredSize.width = 205;
    deleteCRE8guideLayers.onClick = function()
    {
    app.beginUndoGroup("Delete [CRE8] Guide Layers");

    function processComp(comp) {
        if (!(comp instanceof CompItem)) return;

        for (var i = comp.numLayers; i >= 1; i--) {
            var layer = comp.layer(i);
            if (layer.guideLayer && layer.name.indexOf("[CRE8]") !== -1) {
                if (layer.locked) layer.locked = false;
                layer.remove();
            }
        }
    }

    // Iterate over all items in the project
    for (var i = 1; i <= app.project.numItems; i++) {
        var item = app.project.item(i);
        if (item instanceof CompItem) {
            processComp(item);
        }
    }

    app.endUndoGroup();
}();

CreateGuideLayerDeleter_v01.layout.layout(true);
CreateGuideLayerDeleter_v01.layout.resize();
CreateGuideLayerDeleter_v01.onResizing = CreateGuideLayerDeleter_v01.onResize = function () { this.layout.resize(); }

if ( CreateGuideLayerDeleter_v01 instanceof Window ) CreateGuideLayerDeleter_v01.show();

