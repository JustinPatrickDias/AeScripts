// Make sure the project is open
if (app.project === null) {
    alert("Please open a project first.");
} else {
    app.beginUndoGroup('Add _v001 to comp names');

    var selectedItems = app.project.selection;

    if (selectedItems.length === 0) {
        alert("Please select one or more compositions in the Project panel.");
    } else {
        for (var i = 0; i < selectedItems.length; i++) {
            var curItem = selectedItems[i];

            // Only process Comps
            if (curItem instanceof CompItem) {
                curItem.name = curItem.name + "_v001";
            }
        }
        alert('Completed appending "_v001" to selected comps!');
    }

    app.endUndoGroup();
}
