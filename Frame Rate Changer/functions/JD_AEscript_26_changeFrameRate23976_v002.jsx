// After Effects Script: Change frame rate of selected compositions to 23.976




// Function to process selected items
var targetFrameRate = 23.976;
function setFrameRateForSelectedComps() 
{
    var project = app.project;

    if (!project) {
        alert("No project is open.");
        return;
    }

    app.beginUndoGroup("Change Frame Rate to 23.976");

    var selectedItems = project.selection;

    

    if (selectedItems.length === 0) {
        alert("No items are selected. Please select one or more compositions.");
        return;
    }

    var compCount = 0;

    for (var i = 0; i < selectedItems.length; i++) {
        var item = selectedItems[i];

        // Check if the item is a composition
        if (item instanceof CompItem) {
            item.frameRate = targetFrameRate;
            compCount++;
        }
    }

    if (compCount === 0) {
        alert("No compositions were found in the selection.");
    } else {
        alert(compCount + " compositions have been updated to " + targetFrameRate + " fps.");
    }

    app.endUndoGroup();
}

// Run the function
setFrameRateForSelectedComps();


