#!/usr/bin/env bash
# Usage: publish_macro.sh file "commit message"
set -euo pipefail
exec bash "$(dirname "$0")/publish_data.sh" "$2" "$1"
