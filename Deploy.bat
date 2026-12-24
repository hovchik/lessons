@echo off
rem Windows: double-click this file to put the app online on a new Ubuntu server.
rem It logs in to the server and runs deploy/setup.sh there. Steps before this one: deploy/README.md
where ssh >nul 2>nul
if errorlevel 1 (
  echo The Windows "OpenSSH Client" is missing. Add it in Settings, System, Optional features, then try again.
  pause
  exit /b 1
)
set "SERVER="
set "DOMAIN="
set /p "SERVER=Server IP address: "
set /p "DOMAIN=Web address of the site (for example lessons.example.am): "
if not defined SERVER set "DOMAIN="
if not defined DOMAIN (
  echo Both the IP address and the web address are needed.
  pause
  exit /b 1
)
echo.
echo Type the server's root password when asked (nothing shows while you type).
echo The setup then takes about 10 minutes. Keep this window open.
echo.
ssh -t -o StrictHostKeyChecking=accept-new -o ServerAliveInterval=30 "root@%SERVER%" "curl -fsSL https://raw.githubusercontent.com/hovchik/lessons/main/deploy/setup.sh -o setup.sh && bash setup.sh '%DOMAIN%'"
if errorlevel 1 (
  echo.
  echo The setup did not finish. Read the message above, then double-click this file again: that is safe.
) else (
  echo.
  echo Save the admin password shown above before you close this window.
)
pause
