#!/usr/bin/env bash
set -e

# Get the directory where the script is located
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

PID_FILE=".web-server.pid"

if [ ! -f "$PID_FILE" ]; then
    echo "No PID file found ($PID_FILE). Is the server running?"
    exit 0
fi

PID=$(cat "$PID_FILE")

if ps -p "$PID" > /dev/null 2>&1; then
    echo "Stopping server with PID $PID..."
    kill "$PID"
    # Wait for it to exit
    for i in {1..5}; do
        if ! ps -p "$PID" > /dev/null 2>&1; then
            break
        fi
        sleep 0.5
    done
    
    if ps -p "$PID" > /dev/null 2>&1; then
        echo "Force killing..."
        kill -9 "$PID"
    fi
    echo "Server stopped."
else
    echo "Process $PID not found. Cleaning up PID file."
fi

rm "$PID_FILE"
