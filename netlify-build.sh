#!/bin/bash
set -e

echo "Installing dependencies..."
npm install --legacy-peer-deps || npm install --force

echo "Building project..."
npm run build

echo "Build complete!"
ls -la .output/public || echo ".output/public not found"
