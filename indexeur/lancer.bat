@echo off
REM Double-cliquez pour lancer l indexation des photos.
cd /d "%~dp0"
if exist photoindex.exe (photoindex.exe %*) else (python photoindex.py %*)
echo.
pause
