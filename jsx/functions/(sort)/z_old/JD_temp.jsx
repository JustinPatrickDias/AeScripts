{
    app.beginUndoGroup("Replace Names in Layers");

    // Replacement map
    var replacements = {
        "STREEP": "WALTZ",
        "CANNAVALE": "WIEST",
        "COLUCA": "ZELLWEGER"
    };

    var selectedItems = app.project.selection;

    for (var i = 0; i < selectedItems.length; i++) {
        var comp = selectedItems[i];
        if (!(comp instanceof CompItem)) continue;

        for (var j = 1; j <= comp.numLayers; j++) {
            var layer = comp.layer(j);
            var name = layer.name;

            var newName = name;
            for (var find in replacements) {
                var replace = replacements[find];
                var regex = new RegExp(find, "g");
                newName = newName.replace(regex, replace);
            }

            if (newName !== name) {
                layer.name = newName;
            }
        }
    }

    app.endUndoGroup();
}
