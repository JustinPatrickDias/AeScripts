// AddHandles.jsx
// Adds frame handles to selected compositions.
// Works from the Project panel (selected comps) or a Comp timeline (selected precomps).
// Dockable ScriptUI panel.

(function AddHandles(thisObj) {

    // ── UI ────────────────────────────────────────────────────────────────────

    function buildUI(thisObj) {
        var win = (thisObj instanceof Panel)
            ? thisObj
            : new Window("palette", "Add Handles", undefined, { resizeable: true });

        win.orientation = "column";
        win.alignChildren = ["fill", "top"];
        win.spacing = 8;
        win.margins = 12;

        var row = win.add("group");
        row.orientation = "row";
        row.alignChildren = ["left", "center"];
        row.spacing = 8;

        row.add("statictext", undefined, "Handles (frames):");

        var framesField = row.add("edittext", undefined, "10");
        framesField.characters = 6;
        framesField.helpTip = "Number of handle frames to add at head and tail.";

        var goBtn = win.add("button", undefined, "Add Handles");
        goBtn.alignment = ["fill", "top"];

        goBtn.onClick = function () {
            var frames = parseInt(framesField.text, 10);
            if (isNaN(frames) || frames < 1) {
                alert("Please enter a valid number of frames (>=1).");
                return;
            }
            applyHandles(frames);
        };

        framesField.addEventListener("keydown", function (e) {
            if (e.keyName === "Enter" || e.keyName === "Return") goBtn.onClick();
        });

        if (win instanceof Window) {
            win.center();
            win.show();
        } else {
            win.layout.layout(true);
        }

        return win;
    }

    // ── Core logic ────────────────────────────────────────────────────────────

    function applyHandles(handles) {
        var app_project = app.project;
        if (!app_project) { alert("No project open."); return; }

        var viewer = app.activeViewer;
        var isTimelineActive = (viewer && viewer.type === ViewerType.COMPOSITION);

        var compsToProcess = [];
        var parentComp = null;

        if (isTimelineActive) {
            parentComp = app.project.activeItem;
            if (!(parentComp instanceof CompItem)) {
                isTimelineActive = false;
            } else {
                var selectedLayers = parentComp.selectedLayers;
                if (selectedLayers.length === 0) {
                    alert("No layers selected in the active composition.");
                    return;
                }
                for (var i = 0; i < selectedLayers.length; i++) {
                    var lyr = selectedLayers[i];
                    if (lyr instanceof AVLayer && lyr.source instanceof CompItem) {
                        compsToProcess.push({
                            comp:         lyr.source,
                            layer:        lyr,
                            origInPoint:  lyr.inPoint,
                            origOutPoint: lyr.outPoint
                        });
                    }
                }
                if (compsToProcess.length === 0) {
                    alert("No precomp layers selected in the active composition.");
                    return;
                }
            }
        }

        if (!isTimelineActive) {
            var sel = app_project.selection;
            if (!sel || sel.length === 0) {
                alert("No items selected in the Project panel.");
                return;
            }
            for (var j = 0; j < sel.length; j++) {
                if (sel[j] instanceof CompItem) {
                    compsToProcess.push({ comp: sel[j], layer: null });
                }
            }
            if (compsToProcess.length === 0) {
                alert("No compositions selected in the Project panel.");
                return;
            }
        }

        app.beginUndoGroup("Add Handles (" + handles + " frames)");

        try {
            for (var k = 0; k < compsToProcess.length; k++) {
                processComp(compsToProcess[k], handles, parentComp);
            }
        } catch (err) {
            alert("Error: " + err.toString());
        }

        app.endUndoGroup();
    }

    function processComp(entry, handles, parent) {
        var comp  = entry.comp;
        var layer = entry.layer;

        var fps        = comp.frameRate;
        var frameDur   = 1 / fps;
        var handlesSec = handles * frameDur;

        // ── 1. Extend duration ────────────────────────────────────────────────
        // Extend first so subsequent layer startTime edits are within valid range.
        comp.duration = comp.duration + 2 * handlesSec;

        // ── 2. Shift start timecode back by handle frames ─────────────────────
        // displayStartFrame is the integer frame number shown as the first timecode.
        // Reducing it by 'handles' moves the displayed start earlier by that many frames.
        comp.displayStartFrame = comp.displayStartFrame - handles;

        // ── 3. Shift all layers forward by handlesSec ─────────────────────────
        // Moves every layer later in internal comp time so the content stays
        // at the same displayed timecode as before (since the display origin
        // also moved back by the same amount).
        var numLayers = comp.numLayers;
        for (var i = numLayers; i >= 1; i--) {
            comp.layer(i).startTime += handlesSec;
        }

        // ── 4. Keep work area at same absolute position ───────────────────────
        // workAreaStart is in internal comp seconds (from frame 0).
        // Since layers shifted forward by handlesSec, advance the work area too.
        comp.workAreaStart = comp.workAreaStart + handlesSec;
        // comp.workAreaDuration is unchanged

        // ── 5. Adjust in/out points in parent comp (timeline mode only) ───────
        if (layer !== null && parent !== null) {
            var newIn  = entry.origInPoint  - handlesSec;
            var newOut = entry.origOutPoint + handlesSec;

            newIn  = Math.max(newIn,  0);
            newOut = Math.min(newOut, parent.duration);

            layer.inPoint  = newIn;
            layer.outPoint = newOut;
        }
    }

    // ── Entry point ───────────────────────────────────────────────────────────
    buildUI(thisObj);

}(this));