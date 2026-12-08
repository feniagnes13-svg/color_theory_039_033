#!/bin/bash
cd "$(dirname "$0")"
IP=$(ipconfig getifaddr en0 2>/dev/null || hostname -I 2>/dev/null | awk '{print $1}')
echo "Laptop: http://localhost:8000"
echo "HP    : http://$IP:8000"
python3 -m http.server 8000 --bind 0.0.0.0
