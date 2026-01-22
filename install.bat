@echo off
chcp 65001 >nul
echo ========================================
echo   Установка зависимостей
echo ========================================
echo.

REM Проверка наличия Node.js
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ОШИБКА] Node.js не установлен!
    echo Скачайте Node.js с https://nodejs.org/
    pause
    exit /b 1
)

echo [ИНФО] Установка зависимостей...
echo.

call npm install

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo [УСПЕХ] Зависимости установлены!
    echo ========================================
    echo.
    echo Теперь вы можете запустить приложение:
    echo   - Двойной клик на start.bat
    echo   - Или выполните: npm run dev
    echo.
) else (
    echo.
    echo [ОШИБКА] Не удалось установить зависимости
    echo.
)

pause

