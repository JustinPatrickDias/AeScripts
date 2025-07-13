{
    // Ensure a project is open
    if (app.project === null) {
        alert("No project is open.");
    } else {
        app.beginUndoGroup("Set Frame Rate to 29.97 Drop Frame");

        var selectedItems = app.project.selection;
        var changedCount = 0;

        for (var i = 0; i < selectedItems.length; i++) {
            var item = selectedItems[i];

            // Check if the item is a composition
            if (item instanceof CompItem) {
                item.frameRate = 29.97;
                changedCount++;
            }
        }

        app.endUndoGroup();

        alert("Updated " + changedCount + " composition(s) to 29.97 fps (drop frame).");
    }
}
