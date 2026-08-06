#!/usr/bin/env bash
# Inicializa el repositorio git de Riquisimo POS.
# Correr una sola vez, desde la carpeta del proyecto:  bash setup-git.sh
set -e

# Limpia cualquier .git parcial que haya quedado del entorno anterior.
rm -rf .git

git init
git add -A
git commit -m "chore: scaffold inicial Riquisimo POS (Nuxt 3 + TS + GSAP stacked cards)"
git branch -M main

echo ""
echo "✅ Repo inicializado en la rama 'main'."
echo "   Siguiente paso (opcional): conectar un remoto"
echo "   git remote add origin <URL> && git push -u origin main"
