// After Effects Script: Render Frames at Markers
// Adds each selected composition to render queue with a frame at each marker

(function() {
    
    // Check if After Effects is available
    if (typeof app === "undefined") {
        alert("This script must be run in After Effects");
        return;
    }
    
    // Helper function to pad numbers with leading zeros
    function padNumber(num, length) {
        var str = num.toString();
        while (str.length < length) {
            str = '0' + str;
        }
        return str;
    }
    
    // Helper function to convert time to readable string
    function timeToString(timeValue, frameRate) {
        var totalFrames = Math.round(timeValue * frameRate);
        var seconds = Math.floor(totalFrames / frameRate);
        var frames = totalFrames % frameRate;
        var minutes = Math.floor(seconds / 60);
        seconds = seconds % 60;
        
        return padNumber(minutes, 2) + 
               padNumber(seconds, 2) + 
               padNumber(frames, 2);
    }
    
    // Begin undo group
    app.beginUndoGroup("Render Frames at Markers");
    
    try {
        var project = app.project;
        
        if (!project) {
            alert("No project is open.");
            return;
        }
        
        // Get selected compositions
        var selectedComps = [];
        var selectedItems = project.selection;
        
        if (selectedItems.length === 0) {
            alert("Please select one or more compositions in the Project panel.");
            return;
        }
        
        // Filter selected items to only include compositions
        for (var i = 0; i < selectedItems.length; i++) {
            if (selectedItems[i] instanceof CompItem) {
                selectedComps.push(selectedItems[i]);
            }
        }
        
        if (selectedComps.length === 0) {
            alert("No compositions selected. Please select one or more compositions.");
            return;
        }
        
        var totalRenderItems = 0;
        
        // Process each selected composition
        for (var c = 0; c < selectedComps.length; c++) {
            var comp = selectedComps[c];
            var markers = comp.markerProperty;
            
            if (markers.numKeys === 0) {
                alert("Composition '" + comp.name + "' has no markers. Skipping.");
                continue;
            }
            
            // Add render item for each marker
            for (var m = 1; m <= markers.numKeys; m++) {
                var markerTime = markers.keyTime(m);
                var markerComment = "";
                
                // Try to get marker comment for naming
                try {
                    var markerValue = markers.keyValue(m);
                    if (markerValue.comment) {
                        markerComment = markerValue.comment;
                    }
                } catch (e) {
                    // Marker might not have comment, continue
                }
                
                // Add to render queue
                var renderItem = project.renderQueue.items.add(comp);
                
                // Set time span to single frame at marker time
                renderItem.timeSpanStart = markerTime;
                renderItem.timeSpanDuration = comp.frameDuration;
                
                // Create output filename with marker info
                var outputModule = renderItem.outputModule(1);
                var baseName = comp.name;
                var markerIndex = padNumber(m, 3);
                var timeString = timeToString(markerTime, comp.frameRate);
                
                var fileName = baseName + "_Marker" + markerIndex;
                if (markerComment !== "") {
                    // Clean up comment for filename (remove invalid characters)
                    var cleanComment = markerComment;
                    cleanComment = cleanComment.replace(/</g, "_");
                    cleanComment = cleanComment.replace(/>/g, "_");
                    cleanComment = cleanComment.replace(/:/g, "_");
                    cleanComment = cleanComment.replace(/"/g, "_");
                    cleanComment = cleanComment.replace(/\//g, "_");
                    cleanComment = cleanComment.replace(/\\/g, "_");
                    cleanComment = cleanComment.replace(/\|/g, "_");
                    cleanComment = cleanComment.replace(/\?/g, "_");
                    cleanComment = cleanComment.replace(/\*/g, "_");
                    fileName += "_" + cleanComment;
                }
                fileName += "_" + timeString;
                
                // Set output file template (you may want to modify the path)
                try {
                    var outputFile = new File(Folder.desktop.fsName + "/" + fileName + ".png");
                    outputModule.file = outputFile;
                } catch (e) {
                    // If file setting fails, let user know but continue
                    alert("Could not set output file for " + fileName + ". Please set manually.");
                }
                
                // Set to PNG sequence (you can modify this)
                try {
                    outputModule.applyTemplate("PNG Sequence");
                } catch (e) {
                    // Template might not exist, continue with default
                }
                
                totalRenderItems++;
            }
        }
        
        if (totalRenderItems > 0) {
            alert("Added " + totalRenderItems + " render items to the queue.\n\nNote: Output files will be saved to Desktop by default. You may want to change the output location in the Render Queue.");
        } else {
            alert("No render items were added. Make sure your compositions have markers.");
        }
        
    } catch (error) {
        alert("Error: " + error.toString());
    } finally {
        // End undo group
        app.endUndoGroup();
    }
    
})();