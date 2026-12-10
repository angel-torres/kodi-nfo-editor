#!/usr/bin/env sh

SCRIPT_DIR="$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)"
cd "$SCRIPT_DIR" || exit 1

URL="http://localhost:7852"

if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
    echo "Error: Node.js and npm are required but were not found in PATH." >&2
    exit 1
fi

echo "Checking and installing required Node.js packages (express, cors)..."
if ! npm install express cors; then
    echo "Error: Failed to install Node.js dependencies." >&2
    exit 1
fi

if [ -n "${DISPLAY:-}" ] || [ -n "${WAYLAND_DISPLAY:-}" ]; then
    BROWSER_CMD=""
    if command -v xdg-open >/dev/null 2>&1; then
        BROWSER_CMD="xdg-open"
    elif command -v sensible-browser >/dev/null 2>&1; then
        BROWSER_CMD="sensible-browser"
    fi

    if [ -n "$BROWSER_CMD" ]; then
        echo "Opening the Kodi NFO Editor in your default browser..."
        (sleep 1 && "$BROWSER_CMD" "$URL" >/dev/null 2>&1) &
    else
        echo "Could not detect a browser launcher. Open $URL in your browser."
    fi
else
    echo "No graphical display detected. Open $URL in your browser."
fi

echo "Starting the Node.js server..."
exec node server.js
