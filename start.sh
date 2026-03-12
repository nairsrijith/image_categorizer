#!/bin/bash

# Interactive Image Categorizer - macOS/Linux Launcher
# This script starts a local HTTP server to run the web application

echo ""
echo "========================================"
echo "Interactive Image Categorizer"
echo "========================================"
echo ""
echo "Starting web server on port 8000..."
echo ""
echo "Open your browser and go to:"
echo "http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

cd "$(dirname "$0")"
python3 -m http.server 8000
