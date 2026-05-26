// Dupe and Swap
// Version 1.0.0
// Vibe-coded by Justin Patrick Dias

// Q_LayersSelected — returns selected layers in the active comp,
// or null (and reports the error) if no comp is active or nothing is selected
function Q_LayersSelected(setStatus)
{
    var comp = app.project.activeItem;
    if (!comp || !(comp instanceof CompItem))
    {
        setStatus("Please select some layers in a composition.");
        return null;
    }
    var sel = comp.selectedLayers;
    if (!sel || sel.length === 0)
    {
        setStatus("Please select at least one layer.");
        return null;
    }
    return sel;
}

function padNumber(n, width)
{
    var s = String(n);
    while (s.length < width)
    {
        s = "0" + s;
    }
    return s;
}

function escapeRegex(s)
{
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// splitVersion — parses "base_vNNN" out of a name; defaults if no version suffix
function splitVersion(name)
{
    var m = name.match(/^(.*?)([ _])v(\d+)$/i);
    if (m)
    {
        return { base: m[1], sep: m[2], pad: m[3].length, current: parseInt(m[3], 10) };
    }
    return { base: name, sep: "_", pad: 3, current: 0 };
}

// nextVersionedDupeName — name for a duplicated item.
// Names with no version suffix are treated as implicit v001, so the first
// dupe of "myComp" becomes "myComp_v002". Existing versions in the project
// are scanned so dupes always land in the next free slot.
function nextVersionedDupeName(originalName, takenNames)
{
    var parts = splitVersion(originalName);
    var basePattern = new RegExp("^" + escapeRegex(parts.base) + "[ _]v(\\d+)$", "i");
    var maxVersion = 0;
    for (var key in takenNames)
    {
        var match = key.match(basePattern);
        if (match)
        {
            var n = parseInt(match[1], 10);
            if (n > maxVersion) maxVersion = n;
        }
    }
    // Treat an unversioned original as implicit v001
    if (parts.current === 0 && maxVersion < 1)
    {
        maxVersion = 1;
    }
    var next = maxVersion + 1;
    return parts.base + parts.sep + "v" + padNumber(next, parts.pad);
}

function collectAllProjectItemNames()
{
    var names = {};
    var items = app.project.items;
    for (var i = 1; i <= items.length; i++)
    {
        names[items[i].name] = true;
    }
    return names;
}

(function()
{
    var selectedLayers = Q_LayersSelected(alert);
    if (!selectedLayers) return;

    app.beginUndoGroup("Duplicate and Replace Selected Layers");

    // Track sources we've already duplicated so multiple layers sharing a source share the dupe
    var duplicatedSources = {};
    var takenNames = collectAllProjectItemNames();

    for (var i = 0; i < selectedLayers.length; i++)
    {
        var layer = selectedLayers[i];
        var source = layer.source;

        if (source == null) continue;

        var sourceId = source.id;

        if (!duplicatedSources[sourceId])
        {
            var originalName = source.name;
            var dupe = source.duplicate();
            var newName = nextVersionedDupeName(originalName, takenNames);
            dupe.name = newName;
            takenNames[newName] = true;
            duplicatedSources[sourceId] = dupe;
        }

        layer.replaceSource(duplicatedSources[sourceId], false);
    }

    app.endUndoGroup();
})();
