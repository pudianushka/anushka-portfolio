@echo off
cd /d "%~dp0"
call npm install --legacy-peer-deps --no-package-lock || goto :end
call npm install --no-save --no-package-lock --legacy-peer-deps playwright || goto :end
call npx playwright install chromium || goto :end
node scripts/capture-screenshots.mjs
:end
pause
