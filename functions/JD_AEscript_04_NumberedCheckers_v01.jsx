(function () {
    var renderQueue = app.project.renderQueue;
    var seqNumber = 1; // Start the sequence numbering

    // Function to rename the output module
    function renameOutputModule(outputModule, compName, seqNumber) {
        var newName = compName + "_checker" + ("0" + seqNumber).slice(-2);
        outputModule.file = new File(outputModule.file.absoluteURI.replace(/[^\/\\]+$/, newName));
    }

    // Check if there are items in the Render Queue
    if (renderQueue.numItems > 0) {
        app.beginUndoGroup("Rename Render Queue Outputs");

        for (var i = 1; i <= renderQueue.numItems; i++) {
            var renderQueueItem = renderQueue.item(i);

            if (renderQueueItem.status === RQItemStatus.QUEUED) { // Check if the render queue item is queued
                var compName = renderQueueItem.comp.name;

                for (var j = 1; j <= renderQueueItem.numOutputModules; j++) {
                    renameOutputModule(renderQueueItem.outputModule(j), compName, seqNumber);
                    seqNumber++;
                }
            }
        }

        app.endUndoGroup();
        alert("Render Queue outputs renamed successfully!");
    } else {
        alert("No items in the Render Queue.");
    }
})();
