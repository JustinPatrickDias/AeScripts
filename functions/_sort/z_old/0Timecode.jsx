{
    var selectedItems = app.project.selection;

    if (selectedItems.length === 0) {
        alert("Please select at least one composition in the Project panel.");
    } else {
        app.beginUndoGroup("Set Start Timecode to 0");

        var compsChanged = 0;

        for (var i = 0; i < selectedItems.length; i++) {
            var item = selectedItems[i];
            if (item instanceof CompItem) {
                item.displayStartTime = 0;
                compsChanged++;
            }
        }

        app.endUndoGroup();

        alert("Start timecode set to 0 for " + compsChanged + " comp(s).");
    }
}
