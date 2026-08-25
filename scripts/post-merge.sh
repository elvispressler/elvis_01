#!/usr/bin/env bash
set -euo pipefail

# Keep the workspace reproducible after task merges.
# npm ci uses the committed lockfile and is safe to run repeatedly.
npm ci --no-audit --no-fund

# Validate that the merged source still produces the configured deployment output.
npm run build