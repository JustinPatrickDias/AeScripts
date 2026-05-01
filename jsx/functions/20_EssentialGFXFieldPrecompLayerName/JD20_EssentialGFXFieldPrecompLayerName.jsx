(function renameLayersFromEssentialGraphics() {
    var comp = app.project.activeItem;

    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition first.");
        return;
    }

    if (comp.selectedLayers.length === 0) {
        alert("Please select at least one layer.");
        return;
    }

    app.beginUndoGroup("Rename Layers from Essential Graphics");

    var renamedCount = 0;

    for (var i = 0; i < comp.selectedLayers.length; i++) {
        var layer = comp.selectedLayers[i];
        var textValues = [];

        var layerOverrides = layer.property("ADBE Layer Overrides");

        if (!layerOverrides) {
            continue;
        }

        for (var j = 1; j <= layerOverrides.numProperties; j++) {
            var prop = layerOverrides.property(j);

            // Use 6424 directly since PropertyValueType.SOURCE_TEXT is undefined in this AE version
            if (prop && prop.propertyValueType === 6424) {
                try {
                    var val = prop.value.toString().replace(/^\s+|\s+$/g, "");
                    if (val.length > 0) {
                        textValues.push(val);
                    }
                } catch(e) {
                    // skip unreadable props
                }
            }
        }

        if (textValues.length > 0) {
            layer.name = textValues.join(" - ");
            renamedCount++;
        }
    }

    app.endUndoGroup();

    alert("Done! Renamed " + renamedCount + " layer(s).");

})();