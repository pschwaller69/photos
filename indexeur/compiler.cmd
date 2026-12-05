@echo off
REM ============================================================================
REM  Compile photoindex.py en photoindex.exe (un seul fichier, Python non requis
REM  ensuite). Double-cliquez sur ce fichier. Il faut Python 3.10+ installe
REM  (https://www.python.org, cochez "Add python.exe to PATH").
REM  L'exe est cree dans ce dossier ; config.ini, etat.sqlite, journal.log et
REM  exiftool.exe restent a cote de lui.
REM ============================================================================
setlocal
cd /d "%~dp0"
title Compilation de photoindex.exe

where python >nul 2>nul
if errorlevel 1 (
    echo Python est introuvable. Installez-le depuis https://www.python.org
    echo en cochant "Add python.exe to PATH", puis relancez ce fichier.
    goto :fin
)

echo [1/4] Environnement de compilation (.build-venv)...
if not exist ".build-venv\Scripts\python.exe" (
    python -m venv .build-venv
    if errorlevel 1 goto :erreur
)
set "PY=.build-venv\Scripts\python.exe"

echo [2/4] Installation des modules (requests, Pillow, pillow-heif, PyInstaller)...
"%PY%" -m pip install --quiet --upgrade pip
"%PY%" -m pip install --quiet -r requirements.txt pyinstaller
if errorlevel 1 goto :erreur

echo [3/4] Compilation...
"%PY%" -m PyInstaller --noconfirm --clean --onefile --console ^
    --name photoindex ^
    --collect-all pillow_heif ^
    --workpath .build --specpath .build --distpath .build\dist ^
    photoindex.py
if errorlevel 1 goto :erreur

echo [4/4] Copie de photoindex.exe dans ce dossier...
copy /y ".build\dist\photoindex.exe" "photoindex.exe" >nul
if errorlevel 1 goto :erreur
if not exist "config.ini" copy /y "config.example.ini" "config.ini" >nul

echo.
echo Termine : photoindex.exe est pret.
echo  - Verifiez la configuration :  photoindex.exe --test
echo  - Les fichiers lancer*.bat utilisent l'exe automatiquement.
echo  - Les dossiers .build et .build-venv peuvent etre supprimes.
goto :fin

:erreur
echo.
echo La compilation a echoue (voir les messages ci-dessus).

:fin
echo.
pause
