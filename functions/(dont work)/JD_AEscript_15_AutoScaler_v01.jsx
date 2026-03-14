// After Effects Auto Scaler Script
// Scales the selected layer to fill the comp frame without stretching

(function autoScaler() {
    // Check if a comp is active
    var comp = app.project.activeItem;
    if (!(comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    // Check if one layer is selected
    var selectedLayers = comp.selectedLayers;
    if (selectedLayers.length !== 1) {
        alert("Please select exactly one layer.");
        return;
    }

    var layer = selectedLayers[0];
    
    // Start undo group
    app.beginUndoGroup("Auto Scale to Fill Frame");
    
    // Get comp and layer dimensions
    var compWidth = comp.width;
    var compHeight = comp.height;
    var layerWidth = layer.source.width;
    var layerHeight = layer.source.height;
    
    // Calculate the scale needed to cover the comp
    var scaleX = (compWidth / layerWidth) * 100;
    var scaleY = (compHeight / layerHeight) * 100;
    var finalScale = Math.max(scaleX, scaleY);

    // Apply scale while maintaining aspect ratio
    layer.property("Scale").setValue([finalScale, finalScale]);

    // End undo group
    app.endUndoGroup();
    
})();
