// After Effects script to save a frame at each marker in all selected compositions.
(function saveFramesAtMarkers() {
    var selectedItems = app.project.selection;

    if (!selectedItems || selectedItems.length === 0) {
        alert("Please select at least one composition.");
        return;
    }

    app.beginUndoGroup("Save Frames at Markers");

    try {
        for (var i = 0; i < selectedItems.length; i++) {
            var comp = selectedItems[i];

            if (comp instanceof CompItem) {
                if (comp.markerProperty && comp.markerProperty.numKeys > 0) {
                    for (var j = 1; j <= comp.markerProperty.numKeys; j++) {
                        var markerTime = comp.markerProperty.keyTime(j);

                        // Set the work area to the marker time.
                        comp.workAreaStart = markerTime;
                        comp.workAreaDuration = comp.frameDuration;

                        // Use the Save Frame As command to save the frame.
                        app.executeCommand(app.findMenuCommandId("Save Frame As > File"));

                        // Rename and move the saved file to the desktop.
                        var savedFile = new File(Folder.desktop.fsName + "/" + comp.name + ".png"); // Default AE saves here
                        if (savedFile.exists) {
                            var frameFileName = comp.name + "_marker_" + j + ".png";
                            var outputFile = new File(Folder.desktop.fsName + "/" + frameFileName);
                            savedFile.copy(outputFile.fsName);
                            savedFile.remove(); // Clean up the temporary file
                        }
                    }
                } else {
                    alert("Composition '" + comp.name + "' has no markers.");
                }
            }
        }

        alert("Frames saved successfully.");
    } catch (err) {
        alert("An error occurred: " + err.message);
    } finally {
        app.endUndoGroup();
    }
})();
