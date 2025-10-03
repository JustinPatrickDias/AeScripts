{
    app.beginUndoGroup("Duplicate Comps with New Aspect Names");

    var selectedItems = app.project.selection;

    var formats = ["_4x5_", "_1x1_", "_9x16_", "_9x16tt_"];

    for (var i = 0; i < selectedItems.length; i++) {
        var item = selectedItems[i];
        if (!(item instanceof CompItem)) continue;

        var originalName = item.name;
        if (!originalName.match(/_hd_|_uhd_/i)) continue;

        for (var f = 0; f < formats.length; f++) {
            var newName = originalName.replace(/_hd_|_uhd_/i, formats[f]);
            var dup = item.duplicate();
            dup.name = newName;
        }
    }

    app.endUndoGroup();
}
