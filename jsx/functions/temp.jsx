// Nests 2160x3840 vertical comps into 1080x1920 vertical comps at 50% Scale
// And renames "2160x3840" to "9x16"

app.beginUndoGroup("9x16 Nester");

try {
    var proj = app.project;

    // check if project is open
    if (!proj)
        {
            alert("No project open.");
        }
    else
        {
            var selectedItems = proj.selection;

            if (selectedItems.length === 0)
                {
                    alert("No compositions selected.");
                }
            else
                {
                    var processedCount = 0;
                    var skippedCount = 0;

                    for (var i = 0; i < selectedItems.length; i++)
                        {
                            var item = selectedItems[i];

                        // Check if item is a composition
                        if (item instanceof CompItem)
                        {
                            var compName = item.name;

                            // Check if comp is 2160x3840 and has "2160x3840" in name
                            if (item.width === 2160 && item.height === 3840 && compName.indexOf("2160x3840") !== -1)
                                {

                                    // Create new comp name
                                    var newCompName = compName.replace("2160x3840", "9x16");

                                    // Create new 1080x1920 comp
                                    var newComp = proj.items.addComp(
                                        newCompName,
                                        1080,
                                        1920,
                                        item.pixelAspect,
                                        item.duration,
                                        item.frameRate
                                    );

                                    // Move to same folder as original comp
                                    if (item.parentFolder)
                                        {
                                            newComp.parentFolder = item.parentFolder;
                                        }

                                    // Add the source comp as a layer in the new comp
                                    var srcLayer = newComp.layers.add(item);

                                    // Scale to 50%
                                    srcLayer.property("ADBE Transform Group").property("ADBE Scale").setValue([50, 50]);

                                    // Match work area
                                    newComp.workAreaStart = item.workAreaStart;
                                    newComp.workAreaDuration = item.workAreaDuration;

                                    processedCount++;
                                }
                                else
                                {
                                    skippedCount++;
                                }
                        }
                }

                alert("Processing complete!\n\nProcessed: " + processedCount + " comp(s)\nSkipped: " + skippedCount + " comp(s)");
            }
        }
}
catch(e)
{
    alert("Error: " + e.toString());
}

app.endUndoGroup();
