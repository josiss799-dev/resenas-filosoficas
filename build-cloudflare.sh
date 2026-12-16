#!/usr/bin/env bash
set -euo pipefail

HUGO_VERSION="0.170.1"
mkdir -p .bin
curl -sSL "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_${HUGO_VERSION}_linux-amd64.tar.gz" | tar -xz -C .bin hugo

BASE_URL="${SITE_URL:-}"
if [ -z "$BASE_URL" ] && [ -n "${CF_PAGES_URL:-}" ]; then
  if [ "${CF_PAGES_BRANCH:-}" = "main" ]; then
    BASE_URL=$(echo "$CF_PAGES_URL" | sed -E 's|^https://[^.]+\.([^.]+\.pages\.dev)$|https://\1|')
  else
    BASE_URL="$CF_PAGES_URL"
  fi
fi

if [ -n "$BASE_URL" ]; then
  ./.bin/hugo --gc --minify --baseURL "${BASE_URL%/}/"
else
  ./.bin/hugo --gc --minify
fi
