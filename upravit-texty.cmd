@echo off
chcp 65001 >nul
title Zprávy bota
cd /d "%~dp0"
node texty\editor.mjs %*
if errorlevel 1 pause
