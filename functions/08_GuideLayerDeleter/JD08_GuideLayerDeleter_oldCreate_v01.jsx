{
    function deleteMatchingLayers() {
        var proj = app.project;
        if (!proj) {
            alert("No project open.");
            return;
        }

        var selectedItems = proj.selection;
        if (selectedItems.length === 0) {
            alert("Please select one or more comps.");
            return;
        }

        var targetNames = ["compName", "Badge_blue Outlines", "x_Checker_Guides"];
        var nameMatchRegex = /matte|create/i;

        app.beginUndoGroup("Unlock and Delete Specific Layers");

        for (var i = 0; i < selectedItems.length; i++) {
            var comp = selectedItems[i];
            if (!(comp instanceof CompItem)) continue;

            for (var j = comp.numLayers; j >= 1; j--) {
                var layer = comp.layer(j);
                var lname = layer.name.toLowerCase();

                var isExactGuideName = false;
                for (var k = 0; k < targetNames.length; k++) {
                    if (layer.guideLayer && lname === targetNames[k].toLowerCase()) {
                        isExactGuideName = true;
                        break;
                    }
                }

                var matchesRegex = nameMatchRegex.test(lname);

                if (isExactGuideName || matchesRegex) {
                    try {
                        layer.locked = false; // ✅ unlock before removing
                        layer.remove();
                    } catch (err) {
                        alert("Failed to remove layer '" + layer.name + "' in comp '" + comp.name + "'.\n" + err.toString());
                    }
                }
            }
        }

        app.endUndoGroup();
    }

    deleteMatchingLayers();
}
