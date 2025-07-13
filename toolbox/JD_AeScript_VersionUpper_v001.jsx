(function() {
    app.beginUndoGroup("Increment Number at End of Comps");
    var selectedItems = app.project.selection;

    if (selectedItems.length === 0) {
        alert("Please select one or more compositions in the Project panel.");
        return;
    }

    for (var i = 0; i < selectedItems.length; i++) {
        var comp = selectedItems[i];
        if (comp instanceof CompItem) {
            var name = comp.name;
            var regex = /(\d+)$/;
            var match = name.match(regex);

            if (match) {
                var numberStr = match[1];
                var numberVal = parseInt(numberStr, 10) + 1;

                var originalLength = numberStr.length;
                var newNumberStr = numberVal.toString();

                // Manually pad with leading zeros if necessary
                while (newNumberStr.length < originalLength) {
                    newNumberStr = "0" + newNumberStr;
                }

                var newName = name.replace(regex, newNumberStr);
                comp.name = newName;
            } else {
                comp.name = name + "1";
            }
        }
    }

    app.endUndoGroup();
})();
