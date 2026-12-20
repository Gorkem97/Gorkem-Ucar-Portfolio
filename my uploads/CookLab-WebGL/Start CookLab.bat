@echo off
cd /d "%~dp0"
where py >nul 2>nul && (py -3 serve.py "%~f0") || (python serve.py "%~f0")
pause
