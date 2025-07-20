// Point to Null Controller Script
// Creates a null object at the selected 2D point and parents the point to it

(function() {
    // Check if After Effects is available
    if (typeof app === "undefined") {
        alert("This script must be run in After Effects");
        return;
    }

    // Undo group for the entire operation
    app.beginUndoGroup("Point to Null Controller");

    try {
        var comp = app.project.activeItem;
        
        // Check if we have an active composition
        if (!comp || !(comp instanceof CompItem)) {
            alert("Please select a composition");
            return;
        }

        // Get selected properties
        var selectedProps = comp.selectedProperties;
        
        if (selectedProps.length === 0) {
            alert("Please select a 2D point property (like Position, or a point within an effect)");
            return;
        }

        // Process each selected property
        for (var i = 0; i < selectedProps.length; i++) {
            var prop = selectedProps[i];
            
            // If it's an effect or effect group, try to find the actual 2D point within it
            var actualProp = findActual2DProperty(prop);
            
            if (!actualProp) {
                alert("Could not find a 2D point property in '" + prop.name + "'. Please select a 2D point property or an effect containing one.");
                continue;
            }
            
            // Use the actual 2D property
            prop = actualProp;

            // Get the current value and time
            var currentTime = comp.time;
            var currentValue = prop.valueAtTime(currentTime, false);
            
            // Create null object
            var nullLayer = comp.layers.addNull();
            nullLayer.name = prop.name + "_Controller";
            
            // Set null position to the current value of the selected property
            nullLayer.property("Transform").property("Position").setValue(currentValue);
            
            // Create expression to link the property to the null
            var ownerLayer = prop;
            
            // Walk up the property tree to find the owner layer
            while (ownerLayer.parentProperty) {
                ownerLayer = ownerLayer.parentProperty;
            }
            
            // Get the layer that owns this property
            var sourceLayer = null;
            for (var j = 1; j <= comp.numLayers; j++) {
                if (comp.layer(j) === ownerLayer) {
                    sourceLayer = comp.layer(j);
                    break;
                }
            }
            
            if (!sourceLayer) {
                // If we can't find the source layer through the property tree,
                // try to find it by checking all layers for this property
                for (var k = 1; k <= comp.numLayers; k++) {
                    var layer = comp.layer(k);
                    if (hasProperty(layer, prop)) {
                        sourceLayer = layer;
                        break;
                    }
                }
            }
            
            // Build the expression path
            var expressionPath = buildExpressionPath(prop, sourceLayer);
            var expression = 'thisComp.layer("' + nullLayer.name + '").transform.position';
            
            // If the property is not a transform position, we need to convert from comp space
            if (prop.name !== "Position" || isEffectProperty(prop)) {
                if (sourceLayer) {
                    expression = 'var nullPos = thisComp.layer("' + nullLayer.name + '").transform.position;\n';
                    expression += 'thisLayer.fromComp(nullPos);';
                } else {
                    expression = 'thisComp.layer("' + nullLayer.name + '").transform.position';
                }
            }
            
            // Apply the expression
            prop.expression = expression;
            
            // Move null to the top of the layer stack
            nullLayer.moveToBeginning();
        }
        
    } catch (error) {
        alert("Error: " + error.toString());
    } finally {
        app.endUndoGroup();
    }
    
    // Helper function to find the actual 2D property within an effect or property group
    function findActual2DProperty(prop) {
        // If it's already a 2D property, return it
        if (prop.propertyValueType === PropertyValueType.TwoD || 
            prop.propertyValueType === PropertyValueType.TwoD_SPATIAL) {
            return prop;
        }
        
        // If it's a property group (like an effect), search within it
        if (prop.numProperties) {
            for (var i = 1; i <= prop.numProperties; i++) {
                var subProp = prop.property(i);
                var result = findActual2DProperty(subProp);
                if (result) return result;
            }
        }
        
        return null;
    }
    
    // Helper function to check if a layer has a specific property
    function hasProperty(layer, targetProp) {
        return findPropertyInLayer(layer, targetProp) !== null;
    }
    
    // Recursive function to find a property in a layer
    function findPropertyInLayer(group, targetProp) {
        if (group === targetProp) return group;
        
        if (group.numProperties) {
            for (var i = 1; i <= group.numProperties; i++) {
                var prop = group.property(i);
                if (prop === targetProp) return prop;
                
                var result = findPropertyInLayer(prop, targetProp);
                if (result) return result;
            }
        }
        return null;
    }
    
    // Helper function to build expression path
    function buildExpressionPath(prop, sourceLayer) {
        var path = [];
        var current = prop;
        
        while (current && current.parentProperty) {
            if (current.name) {
                path.unshift(current.name);
            }
            current = current.parentProperty;
        }
        
        return path.join(".");
    }
    
    // Helper function to check if property is part of an effect
    function isEffectProperty(prop) {
        var current = prop;
        while (current && current.parentProperty) {
            current = current.parentProperty;
            if (current && current.name === "Effects") {
                return true;
            }
        }
        return false;
    }
    
})();