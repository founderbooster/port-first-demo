#!/usr/bin/env bash
set -euo pipefail

PORT="${PORT:-3000}"

echo "Local URL: http://localhost:${PORT}"
echo "Manual mode: fb bootstrap --domain example.com --env prod --site-port ${PORT}"

PORT="${PORT}" exec node app/server.js
