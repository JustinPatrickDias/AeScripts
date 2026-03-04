(function scaleMasksRobust() {
    var app_project = app.project;
    var activeItem = app_project.activeItem;

    if (!(activeItem instanceof CompItem) || activeItem.selectedLayers.length !== 1) {
        alert("Please select exactly one layer (the Solid with your masks).");
        return;
    }

    var targetLayer = activeItem.selectedLayers[0];
    var scaleFactor = 0.5; // 50%
    
    // Get the Anchor Point for the center of the scale
    var anchor = targetLayer.transform.anchorPoint.value;

    app.beginUndoGroup("Scale All Masks to 50%");

    var foundMasks = 0;

    // Helper function to find masks regardless of internal naming
    function scaleAllMasks(layer) {
        var maskGroup = layer.mask; // This is the standard scripting access for Masks
        
        if (!maskGroup || maskGroup.numProperties === 0) return false;

        for (var i = 1; i <= maskGroup.numProperties; i++) {
            var currentMask = maskGroup.property(i);
            var maskPathProp = currentMask.property("maskShape"); // Use the friendly name
            
            if (maskPathProp) {
                var myShape = maskPathProp.value;
                var vts = myShape.vertices;
                var inT = myShape.inTangents;
                var outT = myShape.outTangents;

                var newVts = [], newInT = [], newOutT = [];

                for (var k = 0; k < vts.length; k++) {
                    // Calculate the vector from anchor to vertex and multiply by 0.5
                    var scaledVertex = [
                        anchor[0] + (vts[k][0] - anchor[0]) * scaleFactor,
                        anchor[1] + (vts[k][1] - anchor[1]) * scaleFactor
                    ];
                    newVts.push(scaledVertex);

                    // Scale the handles (tangents) so the curves stay proportional
                    newInT.push([inT[k][0] * scaleFactor, inT[k][1] * scaleFactor]);
                    newOutT.push([outT[k][0] * scaleFactor, outT[k][1] * scaleFactor]);
                }

                // Update the shape object
                myShape.vertices = newVts;
                myShape.inTangents = newInT;
                myShape.outTangents = newOutT;

                // Push the new path back to the layer
                maskPathProp.setValue(myShape);
                foundMasks++;
            }
        }
        return true;
    }

    var success = scaleAllMasks(targetLayer);

    app.endUndoGroup();

    if (foundMasks > 0) {
        alert("Successfully scaled " + foundMasks + " masks to 50%.");
    } else {
        alert("Error: Still couldn't find any masks on the layer '" + targetLayer.name + "'. Double-check that the masks are directly on this layer and not inside a Pre-comp.");
    }
})();