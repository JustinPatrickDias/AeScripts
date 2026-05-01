{
    app.beginUndoGroup("Semicolons to Dashes");

    var sel = app.project.selection;
    for (var i = 0; i < sel.length; i++) {
        if (sel[i] instanceof CompItem) {
            sel[i].name = sel[i].name.replace(/:/g, "-");
        }
    }

    app.endUndoGroup();
}
