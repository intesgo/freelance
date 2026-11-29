#!/usr/bin/env bash
# ══ Arranque de sesión · 29 nov 2026 ══ Deja el repo listo para trabajar en un solo paso:
# sincroniza main, instala lo que piden el compilador y las pruebas, y muestra el mapa.
set -e
cd "$(dirname "$0")/.."
# Solo se pone en main si está limpio: nunca arrastra cambios a medias ni cambia de rama con trabajo pendiente.
git fetch -q origin main || true
if [ -z "$(git status --porcelain)" ]; then
  RAMA="$(git rev-parse --abbrev-ref HEAD)"
  if [ "$RAMA" = "main" ] || ! git log -1 --format=%H origin/main..HEAD | grep -q .; then
    git checkout -q main && git pull -q --ff-only origin main || true
  else
    echo "(arranque) estás en la rama $RAMA con commits propios: no se cambia de rama"
  fi
else
  echo "(arranque) hay cambios sin guardar: no se cambia de rama ni se trae main"
fi
[ -d node_modules/@babel/standalone ] && [ -d node_modules/esbuild ] || npm ci --no-audit --no-fund --loglevel=error
node scripts/mapa.js "$@"
