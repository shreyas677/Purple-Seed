#!/bin/sh
# General Sans is free to use but may not be redistributed, so it is fetched, not committed.
set -e
cd "$(dirname "$0")/.."; T=$(mktemp -d)
curl -fsSL -o "$T/gs.zip" https://api.fontshare.com/v2/fonts/download/general-sans
unzip -oq "$T/gs.zip" -d "$T"; F="$T/GeneralSans_Complete/Fonts/WEB/fonts"
cp "$F/GeneralSans-Regular.woff2" assets/fonts/general-sans-400.woff2
cp "$F/GeneralSans-Semibold.woff2" assets/fonts/general-sans-600.woff2
cp "$F/GeneralSans-Bold.woff2" assets/fonts/general-sans-700.woff2
rm -rf "$T"; echo "General Sans installed"
