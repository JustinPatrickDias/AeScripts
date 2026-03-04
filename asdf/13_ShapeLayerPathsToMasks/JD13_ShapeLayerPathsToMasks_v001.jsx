(function shapeToMaskCentered() {
    var app_project = app.project;
    var activeItem = app_project.activeItem;

    if (!(activeItem instanceof CompItem) || activeItem.selectedLayers.length !== 1) {
        alert("Please select one Shape Layer.");
        return;
    }

    var sourceLayer = activeItem.selectedLayers[0];
    if (!(sourceLayer instanceof ShapeLayer)) {
        alert("Selected layer is not a Shape Layer.");
        return;
    }

    app.beginUndoGroup("Convert and Center Shapes to Masks");

    var maskSolid = activeItem.layers.addSolid([0, 0, 0], "Centered Masked Solid", activeItem.width, activeItem.height, 1);
    maskSolid.moveBefore(sourceLayer);

    var allPathProps = [];
    function findPaths(propertyGroup, pathArray) {
        for (var i = 1; i <= propertyGroup.numProperties; i++) {
            var currentProp = propertyGroup.property(i);
            if (currentProp.matchName === "ADBE Vector Shape") {
                pathArray.push(currentProp);
            } else if (currentProp instanceof PropertyGroup) {
                findPaths(currentProp, pathArray);
            }
        }
    }
    findPaths(sourceLayer.content, allPathProps);

    // --- CALC BOUNDING BOX ---
    var minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

    for (var i = 0; i < allPathProps.length; i++) {
        var vertices = allPathProps[i].value.vertices;
        for (var v = 0; v < vertices.length; v++) {
            if (vertices[v][0] < minX) minX = vertices[v][0];
            if (vertices[v][0] > maxX) maxX = vertices[v][0];
            if (vertices[v][1] < minY) minY = vertices[v][1];
            if (vertices[v][1] > maxY) maxY = vertices[v][1];
        }
    }

    // Calculate the center of the shape and the center of the comp
    var shapeCenter = [(minX + maxX) / 2, (minY + maxY) / 2];
    var compCenter = [activeItem.width / 2, activeItem.height / 2];
    var offset = [compCenter[0] - shapeCenter[0], compCenter[1] - shapeCenter[1]];

    // --- APPLY PATHS WITH OFFSET ---
    for (var j = 0; j < allPathProps.length; j++) {
        var shapePath = allPathProps[j].value;
        var newVertices = [];
        var vts = shapePath.vertices;

        // Shift every vertex to center it on the solid
        for (var k = 0; k < vts.length; k++) {
            newVertices.push([vts[k][0] + offset[0], vts[k][1] + offset[1]]);
        }

        shapePath.vertices = newVertices;
        
        var newMask = maskSolid.Masks.addProperty("Mask");
        newMask.name = "Mask " + (j + 1);
        newMask.property("ADBE Mask Shape").setValue(shapePath);
    }

    sourceLayer.enabled = false;
    app.endUndoGroup();
    alert("Centered " + allPathProps.length + " paths onto new solid.");
})();