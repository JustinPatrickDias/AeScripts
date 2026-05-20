// SyncPrecompStartTimecode.jsx
// Sets the start timecode of all selected precomps in the active composition
// to match their layer in-point time in the parent comp.
//
// Install: File > Scripts > Run Script File
// Or drop into Scripts/ScriptUI Panels/ for docking.

(function SyncPrecompStartTimecode(thisObj) {

    function buildUI(thisObj) {
        var panel = (thisObj instanceof Panel)
            ? thisObj
            : new Window("palette", "Sync Precomp Timecode", undefined, { resizeable: true });

        panel.orientation = "column";
        panel.alignChildren = ["fill", "top"];
        panel.spacing = 10;
        panel.margins = 16;

        // --- Description ---
        var descText = panel.add("statictext", undefined,
            "Sets the start timecode of each selected precomp layer to match its in-point in the active comp.",
            { multiline: true });
        descText.alignment = "fill";
        descText.preferredSize = [240, 42];

        // --- Divider ---
        var divider = panel.add("panel");
        divider.alignment = "fill";
        divider.preferredSize.height = 2;

        // --- Go button ---
        var goBtn = panel.add("button", undefined, "Go");
        goBtn.alignment = "fill";
        goBtn.preferredSize.height = 28;

        // --- Status ---
        var statusText = panel.add("statictext", undefined, "", { multiline: true });
        statusText.alignment = "fill";
        statusText.preferredSize.height = 48;

        function setStatus(msg, isError) {
            statusText.text = msg;
            var color = isError ? [1, 0.4, 0.2] : [0.4, 0.8, 0.4];
            statusText.graphics.foregroundColor = statusText.graphics.newPen(
                statusText.graphics.PenType.SOLID_COLOR, color, 1
            );
        }

        // --- Logic ---
        goBtn.onClick = function () {
            statusText.text = "";

            var proj = app.project;
            if (!proj) { setStatus("⚠ No project open.", true); return; }

            var activeComp = proj.activeItem;
            if (!activeComp || !(activeComp instanceof CompItem)) {
                setStatus("⚠ No active composition.\nOpen a comp and select precomp layers.", true);
                return;
            }

            // Collect selected precomp layers
            var selectedLayers = activeComp.selectedLayers;
            if (!selectedLayers || selectedLayers.length === 0) {
                setStatus("⚠ No layers selected in the active comp.", true);
                return;
            }

            var precompLayers = [];
            for (var i = 0; i < selectedLayers.length; i++) {
                var layer = selectedLayers[i];
                if ((layer instanceof AVLayer) && (layer.source instanceof CompItem)) {
                    precompLayers.push(layer);
                }
            }

            if (precompLayers.length === 0) {
                setStatus("⚠ No precomp layers found in selection.\nSelect composition layers in the timeline.", true);
                return;
            }

            app.beginUndoGroup("Sync Precomp Start Timecode");

            var updatedCount = 0;
            var errors = [];

            for (var j = 0; j < precompLayers.length; j++) {
                var layer      = precompLayers[j];
                var precomp    = layer.source; // the CompItem being referenced

                // AE timing model:
                //   layer.startTime  = where the precomp's internal t=0 sits on the parent timeline
                //   layer.inPoint    = where the layer is trimmed to start on the parent timeline
                //   displayStartTime = a display-only offset (does not shift internal time)
                //
                // The precomp's internal time at the in-point frame is:
                //   internalTime = layer.inPoint - layer.startTime
                //
                // The absolute (wall-clock) timecode of that same moment in the parent is:
                //   parentComp.displayStartTime + layer.inPoint
                //
                // For the precomp's displayed timecode to match at that internal frame:
                //   precomp.displayStartTime + internalTime = parentComp.displayStartTime + layer.inPoint
                //   precomp.displayStartTime = parentComp.displayStartTime + layer.inPoint - internalTime
                //   precomp.displayStartTime = parentComp.displayStartTime + layer.inPoint - (layer.inPoint - layer.startTime)
                //   precomp.displayStartTime = parentComp.displayStartTime + layer.startTime

                try {
                    var newDisplayStart = activeComp.displayStartTime + layer.startTime;
                    precomp.displayStartTime = newDisplayStart;
                    updatedCount++;
                } catch (e) {
                    errors.push(layer.name + ": " + e.message);
                }
            }

            app.endUndoGroup();

            if (errors.length > 0) {
                setStatus("⚠ " + updatedCount + " updated, " + errors.length + " failed:\n" + errors.join("; "), true);
            } else {
                setStatus("✓ Updated " + updatedCount + " precomp(s) in\n\"" + activeComp.name + "\".", false);
            }
        };

        panel.layout.layout(true);
        panel.layout.resize();
        panel.onResizing = panel.onResize = function () { panel.layout.resize(); };

        return panel;
    }

    var ui = buildUI(thisObj);

    if (ui instanceof Window) {
        ui.center();
        ui.show();
    } else {
        ui.layout.layout(true);
    }

}(this));