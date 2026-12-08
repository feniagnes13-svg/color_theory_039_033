@echo off
cd /d "%~dp0"
echo ============================================
echo  Buka di LAPTOP : http://localhost:8000
echo  Buka di HP     : http://ALAMAT-IP-DI-BAWAH:8000
echo ============================================
ipconfig | findstr /i "IPv4"
echo.
echo (Tekan Ctrl+C untuk berhenti)
where py >nul 2>nul && (py -m http.server 8000 --bind 0.0.0.0) || (python -m http.server 8000 --bind 0.0.0.0)
pause
