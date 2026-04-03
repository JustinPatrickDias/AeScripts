{
    app.beginUndoGroup("Extend Selected Comps to 1 Minute");

    var selectedItems = app.project.selection;
    if (selectedItems.length === 0) {
        alert("Please select one or more compositions in the Project panel.");
    } else {
        for (var i = 0; i < selectedItems.length; i++) {
            var item = selectedItems[i];
            if (item instanceof CompItem) {
                item.duration = 60; // set duration to 60 seconds
            }
        }
    }

    app.endUndoGroup();
}
