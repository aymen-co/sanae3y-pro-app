#!/usr/bin/env bash
# Build the web version into dist/
set -e
npx expo export --platform web
