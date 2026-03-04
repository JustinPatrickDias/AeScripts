// Deep Glow to Deep Glow 2 Converter (Manual Values)
// This script finds all instances of Deep Glow in selected layers,
// adds Deep Glow 2 with Radius 300 and Exposure 0.8, then deletes Deep Glow
//didn't work
(function() {
    app.beginUndoGroup("Replace Deep Glow with Deep Glow 2");
    
    var comp = app.project.activeItem;
    
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please open a composition");
        app.endUndoGroup();
        return;
    }
    
    var selectedLayers = comp.selectedLayers;
    
    if (selectedLayers.length === 0) {
        alert("Please select at least one layer");
        app.endUndoGroup();
        return;
    }
    
    var totalReplaced = 0;
    
    // Helper function to recursively find property by name
    function findProperty(propGroup, propName) {
        for (var i = 1; i <= propGroup.numProperties; i++) {
            var prop = propGroup.property(i);
            if (prop.name === propName) {
                return prop;
            }
            // If it's a group, search recursively
            if (prop.numProperties !== undefined && prop.numProperties > 0) {
                var found = findProperty(prop, propName);
                if (found) return found;
            }
        }
        return null;
    }
    
    // Process each selected layer
    for (var l = 0; l < selectedLayers.length; l++) {
        var layer = selectedLayers[l];
        var effects = layer.property("ADBE Effect Parade");
        
        if (effects) {
            // Store effects to replace
            var effectsToReplace = [];
            
            for (var e = 1; e <= effects.numProperties; e++) {
                var effect = effects.property(e);
                if (effect.name === "Deep Glow") {
                    effectsToReplace.push({
                        effect: effect,
                        index: e
                    });
                }
            }
            
            // Process replacements in reverse order to maintain indices
            for (var r = effectsToReplace.length - 1; r >= 0; r--) {
                var effectData = effectsToReplace[r];
                var oldEffect = effectData.effect;
                var effectIndex = effectData.index;
                
                try {
                    // Add Deep Glow 2
                    var newEffect = effects.addProperty("Deep Glow 2");
                    
                    // Move new effect to old position
                    newEffect.moveTo(effectIndex);
                    
                    // Set Radius to 300
                    var radiusProp = findProperty(newEffect, "Radius");
                    if (radiusProp && radiusProp.canSetValue) {
                        radiusProp.setValue(300);
                    }
                    
                    // Set Exposure to 0.8
                    var exposureProp = findProperty(newEffect, "Exposure");
                    if (exposureProp && exposureProp.canSetValue) {
                        exposureProp.setValue(0.8);
                    }
                    
                    // Remove the old effect (now at effectIndex + 1)
                    effects.property(effectIndex + 1).remove();
                    
                    totalReplaced++;
                    
                } catch (err) {
                    // Silent fail for individual effects
                }
            }
        }
    }
    
    app.endUndoGroup();
    
    alert("Replaced " + totalReplaced + " instance(s) of Deep Glow with Deep Glow 2 (Radius: 300, Exposure: 0.8)");
})();