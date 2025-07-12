// Time Remap Work Area Setter
// Analyzes time remapping and sets the inner precomp work area to match the used frame range

(function() {
    
    app.beginUndoGroup("Set Work Area from Time Remapping");
    
    try {
        // Get active composition
        var activeComp = app.project.activeItem;
        if (!activeComp || !(activeComp instanceof CompItem)) {
            alert("Please select a composition.");
            return;
        }
        
        // Get selected layers
        var selectedLayers = activeComp.selectedLayers;
        if (selectedLayers.length === 0) {
            alert("Please select a precomp layer with time remapping enabled.");
            return;
        }
        
        if (selectedLayers.length > 1) {
            alert("Please select only one precomp layer.");
            return;
        }
        
        var layer = selectedLayers[0];
        
        // Check if it's a precomp layer
        if (!(layer.source instanceof CompItem)) {
            alert("Selected layer is not a precomp layer.");
            return;
        }
        
        // Check if time remapping is enabled
        if (!layer.timeRemapEnabled) {
            alert("Selected layer does not have time remapping enabled.");
            return;
        }
        
        var precomp = layer.source;
        var timeRemapProperty = layer.property("ADBE Time Remapping");
        
        // Get layer timing info
        var layerInTime = layer.inPoint;
        var layerOutTime = layer.outPoint;
        var layerDuration = layerOutTime - layerInTime;
        
        writeLn("=== TIME REMAP ANALYSIS ===");
        writeLn("Layer: " + layer.name);
        writeLn("Source Precomp: " + precomp.name);
        writeLn("Layer In Point: " + formatTime(layerInTime));
        writeLn("Layer Out Point: " + formatTime(layerOutTime));
        writeLn("Layer Duration: " + formatTime(layerDuration));
        writeLn("Number of Time Remap Keys: " + timeRemapProperty.numKeys);
        
        // Initialize min/max tracking
        var minSourceTime = Number.MAX_VALUE;
        var maxSourceTime = Number.MIN_VALUE;
        
        // If there are keyframes, sample at keyframe times
        if (timeRemapProperty.numKeys > 0) {
            writeLn("\n--- KEYFRAME ANALYSIS ---");
            
            for (var k = 1; k <= timeRemapProperty.numKeys; k++) {
                var keyTime = timeRemapProperty.keyTime(k);
                var keyValue = timeRemapProperty.keyValue(k);
                
                writeLn("Key " + k + ": Time=" + formatTime(keyTime) + ", Value=" + formatTime(keyValue));
                
                // Only consider keyframes within the layer's duration
                if (keyTime >= layerInTime && keyTime <= layerOutTime) {
                    minSourceTime = Math.min(minSourceTime, keyValue);
                    maxSourceTime = Math.max(maxSourceTime, keyValue);
                }
            }
        }
        
        // Also sample at layer start and end points
        var startValue = timeRemapProperty.valueAtTime(layerInTime, false);
        var endValue = timeRemapProperty.valueAtTime(layerOutTime, false);
        
        writeLn("\n--- LAYER BOUNDARY VALUES ---");
        writeLn("Value at layer start: " + formatTime(startValue));
        writeLn("Value at layer end: " + formatTime(endValue));
        
        minSourceTime = Math.min(minSourceTime, startValue);
        maxSourceTime = Math.max(maxSourceTime, endValue);
        
        // Sample at regular intervals to catch any extreme values
        var sampleCount = 10;
        var sampleInterval = layerDuration / sampleCount;
        
        writeLn("\n--- SAMPLING ANALYSIS ---");
        for (var i = 0; i <= sampleCount; i++) {
            var sampleTime = layerInTime + (i * sampleInterval);
            if (sampleTime > layerOutTime) sampleTime = layerOutTime;
            
            var sampleValue = timeRemapProperty.valueAtTime(sampleTime, false);
            writeLn("Sample " + i + ": Time=" + formatTime(sampleTime) + ", Value=" + formatTime(sampleValue));
            
            minSourceTime = Math.min(minSourceTime, sampleValue);
            maxSourceTime = Math.max(maxSourceTime, sampleValue);
        }
        
        // Subtract one frame from the minimum source time to account for frame indexing
        minSourceTime = minSourceTime - (1 / activeComp.frameRate);
        
        // Clamp to precomp boundaries
        minSourceTime = Math.max(0, minSourceTime);
        maxSourceTime = Math.min(precomp.duration, maxSourceTime);
        
        writeLn("\n--- RESULTS ---");
        writeLn("Min Source Time: " + formatTime(minSourceTime));
        writeLn("Max Source Time: " + formatTime(maxSourceTime));
        writeLn("Source Range Duration: " + formatTime(maxSourceTime - minSourceTime));
        writeLn("Original Precomp Duration: " + formatTime(precomp.duration));
        
        // Store original work area
        var originalWorkAreaStart = precomp.workAreaStart;
        var originalWorkAreaDuration = precomp.workAreaDuration;
        
        writeLn("\n--- WORK AREA CHANGES ---");
        writeLn("Original Work Area Start: " + formatTime(originalWorkAreaStart));
        writeLn("Original Work Area Duration: " + formatTime(originalWorkAreaDuration));
        
        // Set new work area
        precomp.workAreaStart = minSourceTime;
        precomp.workAreaDuration = maxSourceTime - minSourceTime;
        
        writeLn("New Work Area Start: " + formatTime(precomp.workAreaStart));
        writeLn("New Work Area Duration: " + formatTime(precomp.workAreaDuration));
        
        // Calculate savings
        var originalRange = originalWorkAreaDuration;
        var newRange = precomp.workAreaDuration;
        var savings = ((originalRange - newRange) / originalRange) * 100;
        
        writeLn("Potential savings: " + savings.toFixed(1) + "%");
        writeLn("\n=== WORK AREA UPDATE COMPLETED SUCCESSFULLY ===");
        
    } catch (error) {
        alert("Error: " + error.toString());
    } finally {
        app.endUndoGroup();
    }
    
    function formatTime(seconds) {
        var fps = app.project.activeItem.frameRate;
        var totalFrames = Math.round(seconds * fps);
        var mins = Math.floor(totalFrames / fps / 60);
        var secs = Math.floor((totalFrames / fps) % 60);
        var frames = totalFrames % fps;
        
        return mins + ":" + padZero(secs) + ":" + padZero(frames) + " (" + totalFrames + "f)";
    }
    
    function padZero(num) {
        return (num < 10) ? "0" + num : num.toString();
    }
    
})();