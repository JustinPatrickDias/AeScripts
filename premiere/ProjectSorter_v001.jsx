/**
 * organize_bins.jsx
 * Organizes Adobe Premiere Pro project items into bins
 * that mirror each clip's folder structure on disk.
 *
 * Usage: File > Scripts > Run Script... (or paste into the ExtendScript Toolkit)
 */

(function () {

    // Helper: get or create a bin by name inside a parent bin
    function getOrCreateBin(parentBin, binName) {
        // Search for an existing bin with this name
        for (var i = 0; i < parentBin.children.numItems; i++) {
            var child = parentBin.children[i];
            if (child.type === ProjectItemType.BIN && child.name === binName) {
                return child;
            }
        }
        // Not found – create it
        return parentBin.createBin(binName);
    }

    // Helper: walk the folder path array and return the deepest bin,
    //         creating intermediate bins as needed.
    function getOrCreatePath(rootBin, folders) {
        var current = rootBin;
        for (var i = 0; i < folders.length; i++) {
            var folder = folders[i];
            if (folder === "") continue;          // skip empty segments
            current = getOrCreateBin(current, folder);
        }
        return current;
    }

    // Helper: split a file path into its folder components.
    // Works on both Windows ("C:\foo\bar\file.mp4")
    // and macOS ("/Volumes/Drive/foo/bar/file.mp4").
    // Returns an array of folder names, excluding the filename itself.
    function getFolderParts(filePath) {
        // Normalise backslashes to forward slashes
        var normalised = filePath.replace(/\\/g, "/");
        var parts = normalised.split("/");
        // Remove the last element (the filename)
        parts.pop();
        // Remove empty leading element from absolute paths ("/Volumes/…")
        if (parts.length > 0 && parts[0] === "") {
            parts.shift();
        }
        return parts;
    }

    // Helper: recursively collect all non-bin project items
    function collectClips(bin, results) {
        for (var i = 0; i < bin.children.numItems; i++) {
            var item = bin.children[i];
            if (item.type === ProjectItemType.BIN) {
                collectClips(item, results);
            } else {
                results.push(item);
            }
        }
    }

    // Main
    var proj = app.project;
    if (!proj) {
        alert("No project is open.");
        return;
    }

    var rootBin = proj.rootItem;

    // Collect every non-bin item in the entire project
    var allClips = [];
    collectClips(rootBin, allClips);

    if (allClips.length === 0) {
        alert("No media items found in the project.");
        return;
    }

    // Ask the user which part of the path to use as the bin root.
    // Showing the first clip's path lets them understand the structure.
    var samplePath = "";
    for (var j = 0; j < allClips.length; j++) {
        if (allClips[j].getMediaPath && allClips[j].getMediaPath() !== "") {
            samplePath = allClips[j].getMediaPath();
            break;
        }
    }

    var stripCount = parseInt(
        prompt(
            "How many leading path segments should be STRIPPED from each file path?\n\n" +
            "Example path:\n" + samplePath + "\n\n" +
            "Enter 0 to keep the full path as bins.\n" +
            "Enter a number to skip that many leading folders\n" +
            "(e.g. 3 strips 'C:/Users/Name/' from a Windows path).",
            "0"
        )
    );

    if (isNaN(stripCount) || stripCount < 0) {
        stripCount = 0;
    }

    // Create a top-level bin to hold everything (keeps the project tidy)
    var organizedBin = getOrCreateBin(rootBin, "Organized by Path");

    var moved   = 0;
    var skipped = 0;

    for (var k = 0; k < allClips.length; k++) {
        var clip = allClips[k];

        var mediaPath = "";
        if (clip.getMediaPath) {
            mediaPath = clip.getMediaPath();
        }

        if (mediaPath === "" || mediaPath === null) {
            skipped++;
            continue; // synthetic / offline items with no path
        }

        var folders = getFolderParts(mediaPath);

        // Strip the requested number of leading segments
        if (stripCount > 0) {
            folders = folders.slice(stripCount);
        }

        // If nothing is left after stripping, dump into a generic bin
        if (folders.length === 0) {
            folders = ["Unsorted"];
        }

        var targetBin = getOrCreatePath(organizedBin, folders);

        // moveBin moves the item into the target bin
        clip.moveBin(targetBin);
        moved++;
    }

    alert(
        "Done!\n\n" +
        "Items moved : " + moved + "\n" +
        "Items skipped (no media path): " + skipped + "\n\n" +
        "All organized clips are inside the\n\"Organized by Path\" bin."
    );

}());