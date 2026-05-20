{
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) {
        alert("Please open a composition first.");
    } else {
        var sel = comp.selectedLayers;
        if (sel.length !== 3) {
            alert("Please select exactly 3 layers.");
        } else {
            app.beginUndoGroup("Roto Comp Prep");

            // Sort by layer index so top/middle/bottom matches the layer stack order
            sel.sort(function(a, b) { return a.index - b.index; });

            sel[0].name  = "roto";
            sel[0].label = 1; // Red

            sel[1].name  = "text";
            sel[1].label = 2; // Yellow

            sel[2].name  = "shot";
            sel[2].label = 9; // Green

            app.endUndoGroup();
        }
    }
}
