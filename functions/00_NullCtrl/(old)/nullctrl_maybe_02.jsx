function createCenteredShapeForSelection() {
    var comp = app.project.activeItem;
    if (!(comp && comp instanceof CompItem)) {
        alert("Please select a composition.");
        return;
    }

    var selectedLayers = comp.selectedLayers;
    if (selectedLayers.length === 0) {
        alert("Please select some layers.");
        return;
    }

    app.beginUndoGroup("Create Shape Layer and Parent Selected Layers");

    var totalPosition = [0, 0, 0];
    var count = 0;
    var any3D = false;

    // ✅ Step 1: Find lowest index BEFORE creating shape layer
    var lowestIndex = comp.numLayers + 1;
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];
        if (layer.index < lowestIndex) {
            lowestIndex = layer.index;
        }

        if (layer.parent === null || selectedLayers.indexOf(layer.parent) === -1) {
            var position = layer.position.value;
            totalPosition[0] += position[0];
            totalPosition[1] += position[1];
            if (layer.threeDLayer) {
                totalPosition[2] += position[2];
                any3D = true;
            }
            count++;
        }
    }

    if (count === 0) {
        alert("All selected layers are parented to other selected layers. No layers to center on.");
        app.endUndoGroup();
        return;
    }

    var centerPosition = [
        totalPosition[0] / count,
        totalPosition[1] / count,
        totalPosition[2] / count
    ];

    // ✅ Step 2: Create shape layer AFTER lowest index is known
    var shapeLayer = comp.layers.addShape();
    shapeLayer.name = "Center Shape";
    shapeLayer.threeDLayer = any3D;
    shapeLayer.position.setValue(centerPosition);

    // ✅ Step 3: Move shape layer before the lowest selected layer, only if necessary
    var targetIndex = Math.max(1, lowestIndex - 1);
    if (shapeLayer.index > targetIndex) {
        shapeLayer.moveBefore(comp.layer(targetIndex));
    }

    // ✅ Step 4: Parent selected layers to shape layer (unless already parented to another selected layer)
    for (var i = 0; i < selectedLayers.length; i++) {
        var layer = selectedLayers[i];
        if (layer.parent !== null && selectedLayers.indexOf(layer.parent) !== -1) {
            continue;
        }
        layer.parent = shapeLayer;
    }

    app.endUndoGroup();
}

createCenteredShapeForSelection();