#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

if [ "${1:-}" = "--dev" ]; then
  echo "Starting Grow Your Bushtit! dev server (hot reload)..."
  exec npm run dev -- --open
else
  echo "Building Grow Your Bushtit! for preview..."
  npm run build
  echo "Starting production preview server..."
  exec npm run preview -- --open
fi
