// After Effects Script: Frame Rate Changer Panel
// Save this file with a .jsx or .jsxbin extension in:
// Windows: C:\Program Files\Adobe\Adobe After Effects [version]\Support Files\Scripts\ScriptUI Panels\
// Mac: /Applications/Adobe After Effects [version]/Scripts/ScriptUI Panels/

(function(thisObj) {
    
    function buildUI(thisObj) {
        var win = (thisObj instanceof Panel) ? thisObj : new Window("palette", "Frame Rate Changer", undefined, {resizeable: true});
        
        win.orientation = "column";
        win.alignChildren = ["fill", "top"];
        win.spacing = 10;
        win.margins = 16;
        
        // Title
        var titleGroup = win.add("group");
        titleGroup.orientation = "row";
        titleGroup.alignChildren = ["center", "center"];
        var title = titleGroup.add("statictext", undefined, "Change Frame Rate");
        title.graphics.font = ScriptUI.newFont(title.graphics.font.name, "Bold", 14);
        
        // Dropdown menu
        var dropdownGroup = win.add("group");
        dropdownGroup.orientation = "row";
        dropdownGroup.alignChildren = ["left", "center"];
        dropdownGroup.spacing = 10;
        
        var label = dropdownGroup.add("statictext", undefined, "Frame Rate:");
        
        var frameRates = ["23.976", "24", "25", "29.97", "30", "59.94", "60"];
        var dropdown = dropdownGroup.add("dropdownlist", undefined, frameRates);
        dropdown.selection = 0; // Default to 23.976
        dropdown.preferredSize.width = 100;
        
        // Go button
        var buttonGroup = win.add("group");
        buttonGroup.orientation = "row";
        buttonGroup.alignChildren = ["center", "center"];
        
        var goButton = buttonGroup.add("button", undefined, "Go");
        goButton.preferredSize.width = 120;
        goButton.preferredSize.height = 30;
        
        // Status text
        var statusText = win.add("statictext", undefined, "Select comps and click Go", {multiline: true});
        statusText.alignment = ["fill", "top"];
        statusText.preferredSize.height = 40;
        
        // Button click handler
        goButton.onClick = function() {
            if (dropdown.selection === null) {
                alert("Please select a frame rate.");
                return;
            }
            
            var targetFrameRate = parseFloat(dropdown.selection.text);
            changeFrameRate(targetFrameRate, statusText);
        };
        
        // Layout
        win.layout.layout(true);
        win.layout.resize();
        win.onResizing = win.onResize = function() {
            this.layout.resize();
        };
        
        if (win instanceof Window) {
            win.center();
            win.show();
        } else {
            win.layout.layout(true);
        }
        
        return win;
    }
    
    function changeFrameRate(targetFrameRate, statusText) {
        app.beginUndoGroup("Change Frame Rate to " + targetFrameRate);
        
        var project = app.project;
        if (!project) {
            statusText.text = "Error: No project is open.";
            app.endUndoGroup();
            return;
        }
        
        var selectedItems = project.selection;
        if (selectedItems.length === 0) {
            statusText.text = "Error: No items selected.\nPlease select compositions.";
            app.endUndoGroup();
            return;
        }
        
        var compCount = 0;
        var processedComps = [];
        
        for (var i = 0; i < selectedItems.length; i++) {
            var item = selectedItems[i];
            
            // Check if the item is a composition
            if (item instanceof CompItem) {
                item.frameRate = targetFrameRate;
                processedComps.push(item.name);
                compCount++;
            }
        }
        
        if (compCount === 0) {
            statusText.text = "Error: No compositions found\nin selection.";
        } else {
            statusText.text = "Success! Updated " + compCount + " comp" + (compCount > 1 ? "s" : "") + "\nto " + targetFrameRate + " fps.";
        }
        
        app.endUndoGroup();
    }
    
    var win = buildUI(thisObj);
    
})(this);