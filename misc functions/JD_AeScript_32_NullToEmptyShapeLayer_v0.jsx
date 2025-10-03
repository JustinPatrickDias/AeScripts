// Replace all null objects with empty shape layers in selected comps
(function () {
    app.beginUndoGroup("Replace Nulls with Shapes");

    var comps = app.project.selection;

    if (comps.length === 0) {
        alert("Please select at least one composition.");
        return;
    }

    function copyProperties(source, target) {
        var props = ["Anchor Point", "Position", "Scale", "Rotation", "Orientation", "Opacity"];
        if (source.threeDLayer) {
            props.push("X Rotation", "Y Rotation", "Z Rotation");
        }
        for (var i = 0; i < props.length; i++) {
            var sProp = source.property("Transform").property(props[i]);
            var tProp = target.property("Transform").property(props[i]);
            if (sProp && tProp) {
                if (sProp.isTimeVarying) {
                    for (var k = 1; k <= sProp.numKeys; k++) {
                        var t = sProp.keyTime(k);
                        var v = sProp.keyValue(k);
                        tProp.setValueAtTime(t, v);
                        tProp.setInterpolationTypeAtKey(k, sProp.keyInInterpolationType(k), sProp.keyOutInterpolationType(k));
                    }
                } else {
                    tProp.setValue(sProp.value);
                }
            }
        }
    }

    function copyEffects(source, target) {
        var fx = source.property("ADBE Effect Parade");
        var newFx = target.property("ADBE Effect Parade");
        if (fx && newFx) {
            for (var i = 1; i <= fx.numProperties; i++) {
                var effect = fx.property(i);
                effect.duplicate().moveTo(newFx, i);
            }
        }
    }

    for (var c = 0; c < comps.length; c++) {
        if (!(comps[c] instanceof CompItem)) continue;
        var comp = comps[c];

        var nulls = [];
        for (var i = 1; i <= comp.numLayers; i++) {
            if (comp.layer(i).nullLayer) {
                nulls.push(comp.layer(i));
            }
        }

        for (var n = 0; n < nulls.length; n++) {
            var oldNull = nulls[n];
            var oldName = oldNull.name;

            // Create empty shape layer
            var newShape = comp.layers.addShape();
            newShape.name = oldName;
            newShape.threeDLayer = oldNull.threeDLayer;

            // Copy effects
            copyEffects(oldNull, newShape);

            // Copy transform keyframes
            copyProperties(oldNull, newShape);

            // Fix parenting
            for (var j = 1; j <= comp.numLayers; j++) {
                var child = comp.layer(j);
                if (child.parent === oldNull) {
                    child.parent = newShape;
                }
            }

            // Move shape to same index as null
            newShape.moveBefore(oldNull);

            // Remove old null
            oldNull.remove();
        }
    }

    app.endUndoGroup();
})();
