// Disable (hide) all layers with "_TXT" in selected comps
app.beginUndoGroup("Hide _TXT Layers in Selected Comps");

var selectedItems = app.project.selection;
var hideCount = 0;

for (var i = 0; i < selectedItems.length; i++) {
    var comp = selectedItems[i];
    if (comp instanceof CompItem) {
        for (var j = 1; j <= comp.numLayers; j++) {
            var layer = comp.layer(j);
            if (layer.name.indexOf("_txt") !== -1) {
                layer.enabled = false;
                hideCount++;
            }
        }
    }
}

if (hideCount === 0) {
    alert("No layers with '_TXT' found in selected comps.");
}

app.endUndoGroup();
