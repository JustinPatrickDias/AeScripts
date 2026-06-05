// Scale Composition (Dockable)
// Dockable ScriptUI panel based on Adobe's built-in Scale Composition script.
// Adds two action buttons (Active Comp / Selected Comps in Project panel),
// a responsive layout, and per-mode default values (1.0 / 1920 / 1080).
// Install in After Effects > Scripts > ScriptUI Panels to make it dockable.

(function ScaleComposition(thisObj)
{
    var scriptName = "Scale Composition";

    if (parseFloat(app.version) < 8)
    {
        alert("This script requires After Effects CS3 or later.", scriptName);
        return;
    }

    var DEFAULTS = { scale: 1.0, width: 1920, height: 1080 };

    // Show an alert tagged with this script's name
    function reportAlert(msg)
    {
        alert(msg, scriptName);
    }

    // Q_ActiveComp — active comp, falling back to first selected CompItem (silent if setStatus is null)
    function Q_ActiveComp(setStatus)
    {
        var item = app.project.activeItem;
        if (item && item instanceof CompItem) return item;

        var sel = app.project.selection;
        if (sel)
        {
            for (var i = 0; i < sel.length; i++)
            {
                if (sel[i] instanceof CompItem) return sel[i];
            }
        }

        if (setStatus) setStatus("Please open or select a composition.");
        return null;
    }

    // Q_SelectedComps — CompItems selected in the Project panel (silent if setStatus is null)
    function Q_SelectedComps(setStatus)
    {
        var sel = app.project.selection;
        if (!sel || sel.length === 0)
        {
            if (setStatus) setStatus("No items selected in the Project panel.");
            return null;
        }
        var comps = [];
        for (var i = 0; i < sel.length; i++)
        {
            if (sel[i] instanceof CompItem) comps.push(sel[i]);
        }
        if (comps.length === 0)
        {
            if (setStatus) setStatus("No compositions in selection.");
            return null;
        }
        return comps;
    }

    // True if scaling comp by scale keeps both dimensions within AE's 1..30000 limit
    function testNewScale(comp, scale)
    {
        var w = scale * comp.width;
        var h = scale * comp.height;
        return w >= 1 && w <= 30000 && h >= 1 && h <= 30000;
    }

    // Parent every orphan layer in comp to newParent
    function makeParentLayerOfAllUnparented(comp, newParent)
    {
        for (var i = 1; i <= comp.numLayers; i++)
        {
            var layer = comp.layer(i);
            var wasLocked = layer.locked;
            layer.locked = false;
            if (layer != newParent && layer.parent == null)
            {
                layer.parent = newParent;
            }
            layer.locked = wasLocked;
        }
    }

    // Multiply every camera's zoom in comp by scaleBy (keyframes-aware)
    function scaleAllCameraZooms(comp, scaleBy)
    {
        for (var i = 1; i <= comp.numLayers; i++)
        {
            var layer = comp.layer(i);
            if (layer.matchName != "ADBE Camera Layer") continue;

            var zoom = layer.zoom;
            if (zoom.numKeys == 0)
            {
                zoom.setValue(zoom.value * scaleBy);
            }
            else
            {
                for (var j = 1; j <= zoom.numKeys; j++)
                {
                    zoom.setValueAtKey(j, zoom.keyValue(j) * scaleBy);
                }
            }
        }
    }

    // Scale one comp's dimensions and all of its contents by factor
    function scaleComp(comp, factor)
    {
        var n = comp.layers.addNull();
        n.threeDLayer = true;
        n.position.setValue([0, 0, 0]);

        makeParentLayerOfAllUnparented(comp, n);

        comp.width  = Math.floor(comp.width  * factor);
        comp.height = Math.floor(comp.height * factor);

        scaleAllCameraZooms(comp, factor);

        var s = n.scale.value;
        s[0] *= factor;
        s[1] *= factor;
        s[2] *= factor;
        n.scale.setValue(s);

        n.remove();
    }

    // Display string for a value under the given mode (keeps "1.0" as "1.0", widths as integers)
    function formatForMode(mode, value)
    {
        if (mode === "scale" && value === Math.floor(value))
        {
            return value.toFixed(1);
        }
        if (mode !== "scale")
        {
            return String(Math.round(value));
        }
        return String(value);
    }

    // Build the panel UI and wire up handlers
    function BuildAndShowUI(thisObj)
    {
        // Window
        var win = (thisObj instanceof Panel)
            ? thisObj
            : new Window("palette", scriptName, undefined, { resizeable: true });

        win.orientation = "column";
        win.alignChildren = ["fill", "top"];
        win.spacing = 8;
        win.margins = 10;

        // Heading
        win.add("statictext", undefined, "Scale composition using:");

        // Mode Radios
        var modeGroup = win.add("group");
        modeGroup.orientation = "column";
        modeGroup.alignment = ["fill", "top"];
        modeGroup.alignChildren = ["left", "top"];
        modeGroup.spacing = 2;
        modeGroup.margins = 0;
        var scaleButton  = modeGroup.add("radiobutton", undefined, "New Scale Factor");
        var widthButton  = modeGroup.add("radiobutton", undefined, "New Comp Width");
        var heightButton = modeGroup.add("radiobutton", undefined, "New Comp Height");
        scaleButton.value = true;

        // Input
        var text_input = win.add("edittext", undefined, formatForMode("scale", DEFAULTS.scale));
        text_input.alignment = ["fill", "top"];
        text_input.preferredSize.height = 24;
        text_input.minimumSize.width = 80;

        // Action Buttons
        var btnGroup = win.add("group");
        btnGroup.orientation = "column";
        btnGroup.alignment = ["fill", "top"];
        btnGroup.alignChildren = ["fill", "top"];
        btnGroup.spacing = 4;
        btnGroup.margins = 0;
        var activeBtn   = btnGroup.add("button", undefined, "Scale Active Comp");
        var selectedBtn = btnGroup.add("button", undefined, "Scale Selected Comps");
        activeBtn.preferredSize.height   = 28;
        selectedBtn.preferredSize.height = 28;

        // Per-mode remembered values; reset to DEFAULTS after each successful scale
        var modeValues = { scale: DEFAULTS.scale, width: DEFAULTS.width, height: DEFAULTS.height };

        // Active radio mode as a string key
        function currentMode()
        {
            if (scaleButton.value)  return "scale";
            if (widthButton.value)  return "width";
            return "height";
        }

        // Push the stored value for the current mode into the input field
        function loadFieldForMode()
        {
            var mode = currentMode();
            text_input.text = formatForMode(mode, modeValues[mode]);
        }

        // Save the current input value (if numeric) under the current mode
        function storeFieldForMode()
        {
            var v = parseFloat(text_input.text);
            if (!isNaN(v)) modeValues[currentMode()] = v;
        }

        // Restore every mode to its default and reload the field
        function resetToDefaults()
        {
            modeValues.scale  = DEFAULTS.scale;
            modeValues.width  = DEFAULTS.width;
            modeValues.height = DEFAULTS.height;
            loadFieldForMode();
        }

        // Convert an input value to a scale factor for one comp under the given mode
        function factorFor(comp, mode, value)
        {
            if (mode === "scale")  return value;
            if (mode === "width")  return value / comp.width;
            return value / comp.height;
        }

        // Wiring — radio + input changes are silent; checks happen only on button click
        scaleButton.onClick  = loadFieldForMode;
        widthButton.onClick  = loadFieldForMode;
        heightButton.onClick = loadFieldForMode;
        text_input.onChange  = storeFieldForMode;

        // Scale Active Comp
        activeBtn.onClick = function ()
        {
            storeFieldForMode();

            var value = parseFloat(text_input.text);
            if (isNaN(value))
            {
                reportAlert(text_input.text + " is not a number. Please enter a number.");
                return;
            }

            var comp = Q_ActiveComp(reportAlert);
            if (!comp) return;

            var factor = factorFor(comp, currentMode(), value);
            if (!testNewScale(comp, factor))
            {
                reportAlert("That value would make the comp exceed 1..30000 dimensions.");
                return;
            }

            app.beginUndoGroup(scriptName + ": Active");
            scaleComp(comp, factor);
            app.endUndoGroup();

            resetToDefaults();
        };

        // Scale Selected Comps — each comp gets its own factor in width/height modes
        selectedBtn.onClick = function ()
        {
            storeFieldForMode();

            var value = parseFloat(text_input.text);
            if (isNaN(value))
            {
                reportAlert(text_input.text + " is not a number. Please enter a number.");
                return;
            }

            var comps = Q_SelectedComps(reportAlert);
            if (!comps) return;

            var mode = currentMode();
            var factors = [];
            for (var i = 0; i < comps.length; i++)
            {
                var f = factorFor(comps[i], mode, value);
                if (!testNewScale(comps[i], f))
                {
                    reportAlert("Scaling \"" + comps[i].name + "\" by this value would exceed 1..30000 dimensions. Aborted.");
                    return;
                }
                factors.push(f);
            }

            app.beginUndoGroup(scriptName + ": Selected (" + comps.length + ")");
            for (var k = 0; k < comps.length; k++)
            {
                scaleComp(comps[k], factors[k]);
            }
            app.endUndoGroup();

            resetToDefaults();
            reportAlert("Scaled " + comps.length + " comp" + (comps.length > 1 ? "s" : "") + ".");
        };

        // Resize
        win.layout.layout(true);
        win.onResizing = win.onResize = function ()
        {
            this.layout.resize();
        };

        return win;
    }

    var my_palette = BuildAndShowUI(thisObj);
    if (my_palette != null)
    {
        if (my_palette instanceof Window)
        {
            my_palette.center();
            my_palette.show();
        }
        else
        {
            my_palette.layout.layout(true);
            my_palette.layout.resize();
        }
    }
})(this);
