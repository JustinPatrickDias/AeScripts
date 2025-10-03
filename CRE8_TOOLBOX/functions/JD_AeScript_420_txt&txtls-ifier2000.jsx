{
    var selectedItems = app.project.selection;

    if (selectedItems.length === 0) {
        alert("Please select one or more comps in the Project panel.");
    } else {
        app.beginUndoGroup("Duplicate Comps with _txt and _txtls");

        for (var i = 0; i < selectedItems.length; i++) {
            var item = selectedItems[i];

            if (item instanceof CompItem) {
                // Duplicate with _txt
                var txtComp = item.duplicate();
                txtComp.name = item.name + "_txt";

                // Duplicate with _txtls
                var txtlsComp = item.duplicate();
                txtlsComp.name = item.name + "_txtls";
            }
        }

        app.endUndoGroup();
    }
}
