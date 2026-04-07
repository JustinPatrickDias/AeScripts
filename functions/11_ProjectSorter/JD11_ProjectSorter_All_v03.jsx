{
    function organizeProject()
    {
        app.beginUndoGroup("Sort Project")
        
        var project = app.project;
        var rootFolder = project.rootFolder;



        app.endUndoGroup();
    }
    organizeProject();
}