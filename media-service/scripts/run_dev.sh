#!/usr/bin/env bash
set -e

echo "Starting media-service in dev mode..."

# Переходим в корень media-service
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR/.."

# Source .env if exists
if [ -f ".env" ]; then
  export $(grep -v '^#' .env | xargs)
fi

air


# #!/usr/bin/env bash

# echo "Starting media-service in dev mode..."

# # Source .env if exists
# if [ -f ".env" ]; then
#   export $(grep -v '^#' .env | xargs)
# fi

# air
