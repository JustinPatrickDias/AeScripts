// UHD to HD Comp Converter
// Converts selected 3840x2160 "_uhd" comps to 1920x1080 "_hd" comps at 50% scale

app.beginUndoGroup("UHD to HD Nester");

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
                            
                            // Check if comp is 3840x2160 and has "_uhd" in name
                            if (item.width === 3840 && item.height === 2160 && compName.indexOf("_uhd") !== -1) 
                                {
                                    
                                    // Create new HD comp name
                                    var hdCompName = compName.replace("_uhd", "_hd");
                                    
                                    // Create new 1920x1080 comp
                                    var hdComp = proj.items.addComp(
                                        hdCompName,
                                        1920,
                                        1080,
                                        item.pixelAspect,
                                        item.duration,
                                        item.frameRate
                                    );
                                    
                                    // Move to same folder as original comp
                                    if (item.parentFolder) 
                                        {
                                            hdComp.parentFolder = item.parentFolder;
                                        }
                                    
                                    // Add the UHD comp as a layer in the HD comp
                                    var uhdLayer = hdComp.layers.add(item);
                                    
                                    // Scale to 50%
                                    uhdLayer.property("ADBE Transform Group").property("ADBE Scale").setValue([50, 50]);
                                    
                                    // Match work area
                                    hdComp.workAreaStart = item.workAreaStart;
                                    hdComp.workAreaDuration = item.workAreaDuration;
                                    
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