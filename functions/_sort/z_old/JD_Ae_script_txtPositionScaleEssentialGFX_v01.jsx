(function () {
    app.beginUndoGroup("Auto-Setup Essential Graphics for _txt_ Layers");

    var selectedItems = app.project.selection;

    for (var i = 0; i < selectedItems.length; i++) {
        var comp = selectedItems[i];
        if (!(comp instanceof CompItem)) continue;

        // Open comp in viewer to initialize motionGraphicsTemplate
        app.executeCommand(app.findMenuCommandId("Open in Timeline"));
        comp.openInViewer();

        // Wait for motionGraphicsTemplate to be available
        if (!comp.motionGraphicsTemplate) {
            try {
                comp.motionGraphicsTemplate = comp.motionGraphicsTemplate; // Force initialization
            } catch (e) {
                alert("Essential Graphics panel could not be initialized for comp '" + comp.name + "'.");
                continue;
            }
        }

        var egPanel = comp.motionGraphicsTemplate;

        for (var j = 1; j <= comp.numLayers; j++) {
            var layer = comp.layer(j);
            if (layer.name.indexOf("_txt_") !== -1) {
                var posProp = layer.property("Transform").property("Position");
                var scaleProp = layer.property("Transform").property("Scale");

                try {
                    if (posProp && posProp.canSetExpression) {
                        var posControl = egPanel.addProperty(posProp);
                        posControl.name = layer.name + " Position";
                    }
                    if (scaleProp && scaleProp.canSetExpression) {
                        var scaleControl = egPanel.addProperty(scaleProp);
                        scaleControl.name = layer.name + " Scale";
                    }
                } catch (err) {
                    alert("Error adding properties from layer '" + layer.name + "' in comp '" + comp.name + "':\n" + err.toString());
                }
            }
        }
    }

    app.endUndoGroup();
})();