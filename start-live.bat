@echo off
title YouTube Views Bot - LIVE

cd /d "%~dp0"

echo Iniciando YouTube Views Bot para LIVE...
echo.

set VIDEO_ID=SEU_VIDEO_ID_DA_LIVE
set TOTAL_VIEWS=50
set LIVE_DURATION=60
set CONCURRENT_VIEWS=50
set LIKES=true
set COMMENTS=true
set REPORT=true
set HEADLESS=true

echo Video ID: %VIDEO_ID%
echo Views: %TOTAL_VIEWS%
echo Duration (live): %LIVE_DURATION%s
echo Concurrent views: %CONCURRENT_VIEWS%
echo Likes: %LIKES%
echo Comments: %COMMENTS%
echo Report: %REPORT%
echo.

npm start

echo.
echo Bot finalizado!
pause
