#!/usr/bin/env bash
set -euo pipefail
npm run build
npm test
(cd out && zip -rq -X ../reactnative.zip .)
