#!/usr/bin/env bash
# ══ Arranque de sesión · 29 nov 2026 ══ Deja el repo listo para trabajar en un solo paso:
# sincroniza main, instala lo que piden el compilador y las pruebas, y muestra el mapa.
set -e
cd "$(dirname "$0")/.."
git fetch -q origin main && git checkout -q main && git pull -q origin main
[ -d node_modules/@babel/standalone ] && [ -d node_modules/esbuild ] || npm ci --no-audit --no-fund --loglevel=error
node scripts/mapa.js "$@"
