#!/bin/bash

set -e

echo "Starting Amazon Clone build"

rm -rf dist

mkdir -p dist

cp index.html dist/

cp -r assets dist/

echo "Amazon Clone build completed successfully"
