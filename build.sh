#!/bin/sh
# Bundles src/main.js into app.js (three.js and textures are inlined).
# First time: npm install
cd "$(dirname "$0")"
M=${OPENFIELD_MODULES:-./node_modules}
NODE_PATH=$M $M/.bin/esbuild src/main.js --bundle --minify --format=iife --loader:.jpg=dataurl --loader:.webp=dataurl --loader:.png=dataurl --outfile=app.js --log-level=warning
