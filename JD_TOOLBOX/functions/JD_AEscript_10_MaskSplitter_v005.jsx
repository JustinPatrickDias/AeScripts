(function () {
    var comp = app.project.activeItem;

    if (!(comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    if (comp.selectedLayers.length !== 1) {
        alert("Please select one layer.");
        return;
    }

    app.beginUndoGroup("Transfer Transforms and Split by Masks");

    // Step 1: Transfer transforms to a null object
    var selectedLayer = comp.selectedLayers[0];
    var nullLayer = transferTransformsToNull(selectedLayer);

    // Step 2: Split the original layer by masks
    splitLayerByMasks(selectedLayer, nullLayer);

    app.endUndoGroup();

    function transferTransformsToNull(layer) {
        var layerIndex = layer.index;
        var originalTime = comp.time;
        var originalParent = layer.parent;

        var nullLayer = comp.layers.addNull();
        nullLayer.name = layer.name + " - Controller";
        nullLayer.moveToBeginning();
        nullLayer.moveAfter(comp.layer(layerIndex - 1));

        if (originalParent) {
            nullLayer.parent = originalParent;
        }

        var firstKeyframeTime = getFirstKeyframeTime(layer);
        if (firstKeyframeTime !== null) {
            comp.time = firstKeyframeTime;
        }

        cutPasteTransformProperties(layer, nullLayer);
        layer.parent = nullLayer;
        comp.time = originalTime;

        return nullLayer;

        function getFirstKeyframeTime(layer) {
            var transformProps = ['position', 'scale', 'rotation', 'opacity', 'anchorPoint'];
            for (var i = 0; i < transformProps.length; i++) {
                var prop = layer.transform[transformProps[i]];
                if (prop.numKeys > 0) {
                    return prop.keyTime(1);
                }
            }
            return null;
        }

        function cutPasteTransformProperties(fromLayer, toLayer) {
            var transformProps = ['position', 'scale', 'rotation', 'opacity', 'anchorPoint'];
            for (var i = 0; i < transformProps.length; i++) {
                var propName = transformProps[i];
                var fromProp = fromLayer.transform[propName];
                var toProp = toLayer.transform[propName];

                toProp.setValue(fromProp.value);

                if (fromProp.numKeys > 0) {
                    for (var k = 1; k <= fromProp.numKeys; k++) {
                        var keyTime = fromProp.keyTime(k);
                        var keyValue = fromProp.keyValue(k);
                        var inType = fromProp.keyInInterpolationType(k);
                        var outType = fromProp.keyOutInterpolationType(k);
                        toProp.setValueAtTime(keyTime, keyValue);
                        toProp.setInterpolationTypeAtKey(k, inType, outType);
                    }
                    for (var k = fromProp.numKeys; k >= 1; k--) {
                        fromProp.removeKey(k);
                    }
                }
            }
        }
    }

    function splitLayerByMasks(layer, nullLayer) {
        var maskProps = layer.property("ADBE Mask Parade");

        if (!maskProps || maskProps.numProperties === 0) {
            alert("The selected layer has no masks.");
            return;
        }

        var originalParent = layer.parent;
        var originalIndex = layer.index;

        var newLayers = [];
        for (var i = maskProps.numProperties; i >= 1; i--) {
            var mask = maskProps.property(i);
            var newLayer = layer.duplicate();

            for (var j = maskProps.numProperties; j >= 1; j--) {
                if (j !== i) {
                    newLayer.property("ADBE Mask Parade").property(j).remove();
                }
            }

            newLayer.name = mask.name;
            newLayer.parent = nullLayer;
            newLayers.push(newLayer);
        }

        layer.remove();

        if (originalIndex <= comp.numLayers) {
            nullLayer.moveBefore(comp.layer(originalIndex));
        } else {
            nullLayer.moveToEnd();
        }
    }
})();
