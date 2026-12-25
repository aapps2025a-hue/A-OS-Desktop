#!/bin/zsh
cd "${0:A:h}"
runtime="$(command -v node)"
if [[ -z "$runtime" ]]; then runtime="/Applications/ChatGPT.app/Contents/Resources/node"; fi
if [[ ! -x "$runtime" ]]; then echo 'Install Node.js 22 or later first.'; exit 1; fi
(sleep 1; open http://127.0.0.1:8787/) &
"$runtime" server.mjs
