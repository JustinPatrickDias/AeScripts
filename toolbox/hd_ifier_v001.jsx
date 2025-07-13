(function nestCompsAtHalfRes() {
    var selectedItems = app.project.selection;

    if (selectedItems.length === 0) {
        alert("Please select at least one comp in the Project panel.");
        return;
    }

    app.beginUndoGroup("Nest Comps at Half Resolution");

    for (var i = 0; i < selectedItems.length; i++) {
        var originalComp = selectedItems[i];
        if (!(originalComp instanceof CompItem)) {
            continue;
        }

        // Half resolution settings
        var halfWidth = Math.floor(originalComp.width / 2);
        var halfHeight = Math.floor(originalComp.height / 2);

        // New comp name with "uhd" replaced by "hd"
        var outerCompName = originalComp.name.replace(/uhd/i, "hd");

        // Create the new outer comp
        var outerComp = app.project.items.addComp(
            outerCompName,
            halfWidth,
            halfHeight,
            originalComp.pixelAspect,
            originalComp.duration,
            originalComp.frameRate
        );

        // Add the original comp as a layer and scale it down
        var nestedLayer = outerComp.layers.add(originalComp);

        var scaleFactor = 100 * 0.5;
        nestedLayer.transform.scale.setValue([scaleFactor, scaleFactor]);

        // Adjust anchor point and position to center properly
        nestedLayer.transform.anchorPoint.setValue([
            originalComp.width / 2,
            originalComp.height / 2
        ]);
        nestedLayer.transform.position.setValue([
            halfWidth / 2,
            halfHeight / 2
        ]);
    }

    app.endUndoGroup();
})();
