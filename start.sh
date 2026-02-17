#!/usr/bin/env bash
set -e

# Get the directory where the script is located
SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

PID_FILE=".web-server.pid"
LOG_FILE="dev.log"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "node_modules not found. Installing dependencies..."
    npm install
fi

# Check if already running
if [ -f "$PID_FILE" ]; then
    PID=$(cat "$PID_FILE")
    if ps -p "$PID" > /dev/null 2>&1; then
        echo "Server is already running with PID $PID."
        echo "Use ./stop.sh to stop it first."
        exit 1
    else
        echo "Found stale PID file. Removing..."
        rm "$PID_FILE"
    fi
fi

# optional: Check if backend is running (assuming port 8000)
if ! curl -s localhost:8000/api/health > /dev/null; then
    echo "Warning: Backend does not seem to be running on port 8000."
    echo "You might want to start the backend in ../birkat/start.sh"
    # We continue anyway as frontend development might be possible without backend or mocked
fi

echo "Starting frontend server..."
nohup npm run dev > "$LOG_FILE" 2>&1 &
PID=$!
echo $PID > "$PID_FILE"

echo "Server started with PID $PID. Logs are being written to $LOG_FILE."

# Wait a moment to check for immediate crashes and show the URL
sleep 2
if ps -p "$PID" > /dev/null 2>&1; then
    echo "Server is running."
    # Try to extract the local URL from the log file
    URL=$(grep "Local:" "$LOG_FILE" | grep -o 'http://[^ ]*' || echo "See $LOG_FILE for URL")
    echo "Access the app at: $URL"
else
    echo "Server failed to start. Check $LOG_FILE for details."
    cat "$LOG_FILE"
    rm "$PID_FILE"
    exit 1
fi
