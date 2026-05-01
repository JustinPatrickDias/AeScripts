{
    function addHandlesToComps() {
        var proj = app.project;
        var selectedItems = proj.selection;

        app.beginUndoGroup("Add 0.5s Handles");

        for (var i = 0; i < selectedItems.length; i++) {
            var comp = selectedItems[i];

            if (!(comp instanceof CompItem)) continue;

            var frameRate = comp.frameRate;
            var halfSecond = 0.5;
            var oneSecond = 1.0;

            // Extend comp duration by 1 second
            comp.duration += oneSecond;

            // Move all layers earlier in time by 0.5s (by increasing startTime)
            for (var j = 0; j < comp.numLayers; j++) {
                var layer = comp.layer(j + 1);
                layer.startTime += halfSecond;
            }

            // Adjust comp's display start time (shift timecode back by 0.5s)`
            comp.displayStartTime -= halfSecond;
        }

        app.endUndoGroup();
    }

    addHandlesToComps();
}
