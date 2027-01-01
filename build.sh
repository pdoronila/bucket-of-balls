#!/bin/sh
# Builds dist/index.html, one self-contained page. Needs Blood 0.0.30, clang, wasm-ld and node.
set -eu
cd "$(dirname "$0")"
mkdir -p dist
blood build range.root --target wasm32-unknown-unknown --emit cdylib -o dist/range.wasm
node -e 'const f=require("fs");f.writeFileSync("dist/index.html",f.readFileSync("web/page.html","utf8").replace("%%WASM%%",()=>f.readFileSync("dist/range.wasm").toString("base64")))'
ls -l dist
