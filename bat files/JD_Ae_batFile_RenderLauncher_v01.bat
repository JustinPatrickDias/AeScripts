@echo off
setlocal enabledelayedexpansion

echo After Effects Render Launcher
echo.

:: Use PowerShell to show a proper file dialog
echo Opening file dialog...
for /f "delims=" %%i in ('powershell -noprofile -command "Add-Type -AssemblyName System.Windows.Forms; $dialog = New-Object System.Windows.Forms.OpenFileDialog; $dialog.Title = 'Select After Effects Project File'; $dialog.Filter = 'After Effects Projects (*.aep)|*.aep|All Files (*.*)|*.*'; $dialog.InitialDirectory = [Environment]::GetFolderPath('Desktop'); if($dialog.ShowDialog() -eq 'OK') { Write-Output $dialog.FileName }"') do set "selectedfile=%%i"

:: Check if a file was selected
if not defined selectedfile (
    echo No file selected. Exiting...
    pause
    exit /b
)

echo Selected file: %selectedfile%
echo.

:: Execute After Effects render command
echo Starting After Effects render...
echo Command: "C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\aerender.exe" -project "%selectedfile%"
echo.

"C:\Program Files\Adobe\Adobe After Effects 2026\Support Files\aerender.exe" -project "%selectedfile%"

echo.
echo Render complete!
pause
