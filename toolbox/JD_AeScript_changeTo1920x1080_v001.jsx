{
    // Change resolution constants
    var NEW_WIDTH = 1920;
    var NEW_HEIGHT = 1080;

    // Begin undo group
    app.beginUndoGroup("Set Resolution to 1920x1080");

    var selectedItems = app.project.selection;

    for (var i = 0; i < selectedItems.length; i++) {
        var item = selectedItems[i];

        // Only affect compositions
        if (item instanceof CompItem) {
            item.width = NEW_WIDTH;
            item.height = NEW_HEIGHT;
        }
    }

    app.endUndoGroup();
}
