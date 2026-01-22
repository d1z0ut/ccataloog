@echo off
chcp 65001 >nul
echo ========================================
echo   Запуск Telegram Mini App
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

REM Проверка наличия node_modules
if not exist "node_modules" (
    echo [ИНФО] Установка зависимостей...
    echo.
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo [ОШИБКА] Не удалось установить зависимости
        pause
        exit /b 1
    )
    echo.
)

echo [ИНФО] Запуск приложения...
echo.
echo Приложение будет доступно по адресу:
echo http://localhost:3000
echo.
echo Для остановки нажмите Ctrl+C
echo ========================================
echo.

call npm run dev

pause

