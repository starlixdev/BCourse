@echo off
cd /d "%~dp0"
node iniciar.mjs
if errorlevel 1 pause
