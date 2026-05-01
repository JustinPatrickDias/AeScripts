// Reposition existing layers in active comp based on source start timecode
// Accounts for the outer comp's own start timecode offset

var comp = app.project.activeItem;

if (!comp || !(comp instanceof CompItem)) {
    alert("Please make your overcut composition active first.");
} else {
    app.beginUndoGroup("Reposition Layers by Source Timecode");

    var compOffset = comp.displayStartTime; // The outer comp's own TC offset

    for (var i = 1; i <= comp.layers.length; i++) {
        var layer = comp.layers[i];
        var source = layer.source;

        if (source && source instanceof CompItem) {
            // Subtract outer comp's offset so placement lands at the right absolute TC
            layer.startTime = source.displayStartTime - compOffset;

        } else if (source && source instanceof FootageItem) {
            var startSeconds = source.footage.nativeStartTime;
            layer.startTime = startSeconds - compOffset;
        }
    }

    app.endUndoGroup();
    alert("Layers repositioned by source timecode.");
}