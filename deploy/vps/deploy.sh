#!/usr/bin/env bash
# Update the live site from the main branch: bash deploy/vps/deploy.sh
# Stops before restarting if any step fails, so the running site stays up.
set -euo pipefail
cd "$(dirname "$0")/../.."
git fetch --quiet origin main
git reset --hard origin/main
pnpm install --frozen-lockfile
set -a; . ./.env; set +a
pnpm payload migrate              # database changes first; a failure stops here
pnpm build
pm2 reload deploy/vps/ecosystem.config.cjs --update-env
pm2 save
echo "Deployed $(git rev-parse --short HEAD)"
