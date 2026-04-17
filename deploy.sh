#!/bin/bash

echo ""
echo "🪷 Nimantran — Netlify Deploy Script"
echo "====================================="
echo ""

# Install Netlify CLI if not present
if ! command -v netlify &> /dev/null; then
  echo "📦 Installing Netlify CLI..."
  npm install -g netlify-cli
fi

echo "✅ Netlify CLI ready"
echo ""

# Login (opens browser)
echo "🔐 Logging in to Netlify (browser will open)..."
netlify login

echo ""
echo "🔗 Linking to your site (nimantran01)..."
netlify link --name nimantran01

echo ""
echo "🚀 Building and deploying..."
netlify deploy --build --prod

echo ""
echo "✅ Done! Visit https://nimantran01.netlify.app"
