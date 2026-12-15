#!/usr/bin/env bash
# Nightly database and uploads backup, kept 14 days.
# crontab -e →  15 2 * * * /var/www/bidecerp/deploy/vps/backup.sh >> /var/log/bidecerp/backup.log 2>&1
set -euo pipefail
cd "$(dirname "$0")/../.."
set -a; . ./.env; set +a
DIR=/var/backups/bidecerp; mkdir -p "$DIR"
STAMP=$(date +%F-%H%M)
pg_dump --no-owner --no-acl -Fc "$DATABASE_URL" > "$DIR/db-$STAMP.dump"
tar -czf "$DIR/uploads-$STAMP.tar.gz" media private-documents 2>/dev/null || true
find "$DIR" -type f -mtime +14 -delete
echo "Backup $STAMP done"
