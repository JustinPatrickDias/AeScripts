// PasteIntoSelectedComps.jsx
// Pastes the clipboard layer(s) into each selected composition in the Project panel.

(function pasteIntoSelectedComps() {

    var project = app.project;
    var selection = project.selection;

    if (!selection || selection.length === 0) {
        alert("No items selected. Please select one or more compositions in the Project panel.");
        return;
    }

    // Filter to comps only
    var targetComps = [];
    for (var i = 0; i < selection.length; i++) {
        if (selection[i] instanceof CompItem) {
            targetComps.push(selection[i]);
        }
    }

    if (targetComps.length === 0) {
        alert("No compositions found in selection.");
        return;
    }

    app.beginUndoGroup("Paste Into Selected Comps");

    var pasted = 0;

    for (var i = 0; i < targetComps.length; i++) {
        // Set the comp as the active item so paste targets it
        targetComps[i].openInViewer();
        // Select all layers in the comp and deselect so clipboard goes to top
        var layers = targetComps[i].layers;
        for (var j = 1; j <= layers.length; j++) {
            layers[j].selected = false;
        }
        app.executeCommand(app.findMenuCommandId("Paste"));
        pasted++;
    }

    app.endUndoGroup();

    alert("Done! Pasted into " + pasted + " composition(s).");

})();