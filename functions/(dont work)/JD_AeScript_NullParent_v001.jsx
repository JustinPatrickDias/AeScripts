// Script to Link a Selected Effect's Position Property to a New Null
// (c) 2025 Your Name/Company - v3 with syntax fix and robust naming

(function main() {
    app.beginUndoGroup("Link Effect Property to Null");

    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem)) {
        alert("Please select a composition first.");
        app.endUndoGroup();
        return;
    }

    var selectedProps = comp.selectedProperties;
    if (selectedProps.length === 0) {
        alert("Please select a property to link. Ensure you have clicked directly on the property name in the timeline (e.g., 'Flare Center' within a Lens Flare effect).");
        app.endUndoGroup();
        return;
    }

    var selectedProp = selectedProps[0];

    if (!selectedProp) {
        alert("Error: The script could not get a valid selected property, even though a selection was reported.\nPlease try selecting the property again very specifically.\nselectedProps array length: " + selectedProps.length);
        app.endUndoGroup();
        return;
    }

    if (typeof PropertyValueType === "undefined") {
        alert("Critical Error: The 'PropertyValueType' object is undefined. This script cannot run correctly. Are you running this outside of After Effects?");
        app.endUndoGroup();
        return;
    }

    if (!selectedProp.propertyValueType) {
        alert("Error: The selected item '" + selectedProp.name + "' (MatchName: " + selectedProp.matchName + ") does not have a 'propertyValueType'.\nIt might be a Property Group (like 'Effects' or the effect name itself) rather than an actual property.\nPlease select a specific animatable property within the effect (e.g., 'Point', 'Flare Center', 'Position').");
        app.endUndoGroup();
        return;
    }

    if (selectedProp.propertyValueType !== PropertyValueType.TwoD_SPATIAL &&
        selectedProp.propertyValueType !== PropertyValueType.ThreeD_SPATIAL &&
        selectedProp.propertyValueType !== PropertyValueType.TwoD &&
        selectedProp.propertyValueType !== PropertyValueType.ThreeD) {
        alert("The selected property '" + selectedProp.name + "' (Type: " + selectedProp.propertyValueType.toString() + ") is not a 2D or 3D spatial/positional type that this script can link.");
        app.endUndoGroup();
        return;
    }

    var parentEffect = null;
    var layerOfProperty = null;
    var effectsGroupForLayer = null;

    var currentParent = selectedProp;
    while (currentParent.parentProperty !== null) {
        currentParent = currentParent.parentProperty;
        if (currentParent.matchName === "ADBE Effect Parade") {
            effectsGroupForLayer = currentParent;
            var tempParent = selectedProp.parentProperty;
            while(tempParent !== null && tempParent !== effectsGroupForLayer) {
                if (tempParent.matchName.indexOf("ADBE ") === 0 && tempParent.propertyIndex > 0 && tempParent.parentProperty === effectsGroupForLayer) {
                    parentEffect = tempParent;
                    break;
                }
                tempParent = tempParent.parentProperty;
            }
            break;
        }
    }

    if (effectsGroupForLayer && effectsGroupForLayer.parentProperty && effectsGroupForLayer.parentProperty instanceof AVLayer) {
        layerOfProperty = effectsGroupForLayer.parentProperty;
    }

    if (!layerOfProperty) {
         alert("Could not determine the layer of the selected property. Please ensure you've selected a property on a layer.");
         app.endUndoGroup();
         return;
    }

    if (!parentEffect) {
        alert("The selected property '" + selectedProp.name + "' does not appear to be directly within an identifiable effect. This script is designed for effect properties.\n(Could not find parent effect under 'ADBE Effect Parade' for layer '" + layerOfProperty.name + "').");
        app.endUndoGroup();
        return;
    }

    var nullLayer = null; // Declare nullLayer here to be in scope for potential cleanup
    try {
        nullLayer = comp.layers.addNull(comp.duration); // This was line 74

        // --- Start of revised naming logic (replaces original line 75) ---
        var namePart1 = "Layer";
        if (layerOfProperty && layerOfProperty.name && layerOfProperty.name.length > 0) {
            namePart1 = layerOfProperty.name.substring(0, Math.min(10, layerOfProperty.name.length));
        }

        var namePart2 = "Effect";
        if (parentEffect && parentEffect.name && parentEffect.name.length > 0) {
            var tempName2 = parentEffect.name.substring(0, Math.min(10, parentEffect.name.length));
            namePart2 = tempName2.replace(/[^a-zA-Z0-9_]/g, ''); // Remove non-alphanumeric from this part
        }

        var namePart3 = "Prop";
        if (selectedProp && selectedProp.name && selectedProp.name.length > 0) {
            var tempName3 = selectedProp.name.replace(/[^a-zA-Z0-9_]/g, '_'); // Replace non-alphanumeric with underscore
            namePart3 = tempName3.substring(0, Math.min(10, tempName3.length));
        }

        var finalNullName = namePart1 + "_" + namePart2 + "_" + namePart3 + "_Ctrl";

        // Ensure the name is not just "___Ctrl" or empty after sanitization
        if (finalNullName.replace(/_/g, "").toLowerCase() === "ctrl") {
            finalNullName = "Linked_Null_Ctrl_" + Math.floor(Math.random() * 1000); // Add random number to make it unique
        }

        // Layer names in After Effects have a maximum length (typically 31 characters for older versions, might be more flexible now but good to be safe)
        if (finalNullName.length > 31) {
            finalNullName = finalNullName.substring(0, 31);
        }
        nullLayer.name = finalNullName;
        // --- End of revised naming logic ---

        nullLayer.startTime = layerOfProperty.startTime;

        if (layerOfProperty.threeDLayer) {
            nullLayer.threeDLayer = true;
        }

        var expressionText = "";
        var nullPositionProp = nullLayer.property("Transform").property("Position");

        if (selectedProp.propertyValueType === PropertyValueType.ThreeD_SPATIAL || selectedProp.propertyValueType === PropertyValueType.ThreeD) {
            if (!nullLayer.threeDLayer) {
                nullLayer.threeDLayer = true;
            }
            expressionText = "L = thisComp.layer(\"" + nullLayer.name + "\");\n";
            if (layerOfProperty.threeDLayer) {
                 expressionText += "thisLayer.fromComp(L.toComp(L.transform.anchorPoint));";
            } else {
                 expressionText += "val = L.toComp(L.transform.anchorPoint); [val[0], val[1]];"; // 2D layer, 3D prop - take XY of world
            }
        } else {
            expressionText = "L = thisComp.layer(\"" + nullLayer.name + "\");\n";
            if (layerOfProperty.threeDLayer) {
                expressionText += "thisLayer.fromComp(L.toComp(L.transform.anchorPoint));";
            } else {
                expressionText += "pos = L.transform.position;\n";
                expressionText += "[pos[0], pos[1]];";
            }
        }

        if (selectedProp.canSetExpression) {
            selectedProp.expression = expressionText;
            var currentPropValue = selectedProp.value;
            try {
                if (selectedProp.propertyValueType === PropertyValueType.TwoD_SPATIAL || selectedProp.propertyValueType === PropertyValueType.TwoD) {
                    var initialPos2D = [currentPropValue[0], currentPropValue[1]];
                    var zVal = (nullLayer.threeDLayer && currentPropValue.length > 2 && layerOfProperty.threeDLayer) ? currentPropValue[2] : 0; // try to preserve Z if available and relevant
                    if (layerOfProperty.threeDLayer) {
                        var layerSpacePoint = [initialPos2D[0], initialPos2D[1], zVal];
                        var worldSpacePoint = layerOfProperty.toComp(layerSpacePoint);
                        nullPositionProp.setValue(worldSpacePoint);
                    } else {
                         // For 2D layer, property value is already in a space compatible with world for X,Y
                        nullPositionProp.setValue([initialPos2D[0], initialPos2D[1], 0]);
                    }
                } else if (selectedProp.propertyValueType === PropertyValueType.ThreeD_SPATIAL || selectedProp.propertyValueType === PropertyValueType.ThreeD) {
                    if (layerOfProperty.threeDLayer) {
                        var worldSpacePoint = layerOfProperty.toComp(currentPropValue);
                        nullPositionProp.setValue(worldSpacePoint);
                    } else {
                        nullPositionProp.setValue(currentPropValue); // 3D prop on 2D layer, set null directly
                    }
                }
            } catch(valErr) {
                alert("Note: Could not accurately set initial null position from property value. Error: " + valErr.toString() + "\nPlease set it manually if needed.");
            }

            nullLayer.selected = true;
            layerOfProperty.selected = true;
            selectedProp.selected = true;

            alert("Null '" + nullLayer.name + "' created and linked to '" + selectedProp.name + "' of effect '" + parentEffect.name + "' on layer '" + layerOfProperty.name + "'.");

        } else {
            alert("The selected property '" + selectedProp.name + "' cannot have an expression applied.");
            if (nullLayer && !nullLayer.removed) nullLayer.remove();
        }

    } catch (e) {
        alert("Script Error during null creation or linking: " + e.toString() + "\nLine: " + e.line);
        if (nullLayer && !nullLayer.removed) nullLayer.remove();
    }

    app.endUndoGroup();
})();