{
    function makeGuidesAndLabelNone() {
        var comp = app.project.activeItem;
        
        // 1. Check if a composition is active
        if (!comp || !(comp instanceof CompItem)) {
            // No alert needed for failure, just exit silently
            return;
        }

        var selectedLayers = comp.selectedLayers;
        var selectedCount = selectedLayers.length;
        var existingGuidesChangedCount = 0;
        var totalLayersChanged = 0;

        // Exit silently if no layers are selected, as the primary intent is to act on selection
        if (selectedCount === 0) {
            // We still proceed to Phase 2 to catch any existing guides, even if nothing is selected
            // But we skip Phase 1
        } else {
            // 2. Phase 1: Convert SELECTED layers to guides and set their label to None
            for (var i = 0; i < selectedCount; i++) {
                var layer = selectedLayers[i];
                
                try {
                    // Set to Guide Layer (making it non-rendering)
                    layer.guideLayer = true;
                    // Set Label to None (Label ID 0)
                    layer.label = 0; 
                    totalLayersChanged++;
                } catch (err) {
                    // Silently fail for layer types that might not support these properties
                }
            }
        }
        
        // 3. Phase 2: Iterate over ALL layers to ensure ALL guide layers have the "None" label
        // Layer indices are 1-based, so loop from 1 to numLayers
        for (var i = 1; i <= comp.numLayers; i++) {
            var layer = comp.layer(i);
            
            try {
                // Check if it's an existing guide layer AND its label is not already 0 (None)
                if (layer.guideLayer === true && layer.label !== 0) {
                    layer.label = 0;
                    existingGuidesChangedCount++;
                }
            } catch (err) {
                // Silently fail for layers that don't have the guideLayer property
            }
        }

        // 4. Report Results - ALL alerts removed for silent operation
        // The script now just runs and finishes.
    }

    // Wrap in Undo Group
    app.beginUndoGroup("Set Guides and Label None");
    try {
        makeGuidesAndLabelNone();
    } catch (e) {
        // If an error occurs, we still don't alert, but you can check the After Effects info panel for error details
    } finally {
        app.endUndoGroup();
    }
}