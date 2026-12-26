@echo off
chcp 65001 >nul
echo.
echo  ╔══════════════════════════════════════════════╗
echo  ║       🚗  Youssef Motors — Démarrage IA      ║
echo  ╚══════════════════════════════════════════════╝
echo.

REM Vérifier si Node.js est installé
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
  echo  ❌  Node.js n'est pas installé.
  echo  ➡  Télécharge-le sur : https://nodejs.org
  pause
  exit /b 1
)

REM Vérifier si .env existe
if not exist ".env" (
  echo  ❌  Fichier .env manquant !
  echo  ➡  Copie .env.example en .env et ajoute ta clé GROQ_API_KEY.
  echo.
  pause
  exit /b 1
)

REM Installer les dépendances si node_modules absent
if not exist "node_modules" (
  echo  📦  Installation des dépendances...
  npm install
  if %ERRORLEVEL% NEQ 0 (
    echo  ❌  Erreur lors de npm install.
    pause
    exit /b 1
  )
)

echo  ✅  Démarrage du serveur Youssef Motors...
echo  🌐  Ouvre http://localhost:3000 dans ton navigateur.
echo.
echo  (Appuie sur Ctrl+C pour arrêter le serveur)
echo.

node server.js

pause
