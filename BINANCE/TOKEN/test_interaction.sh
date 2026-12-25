#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail
source "$HOME/.sadv41_secrets.env"
python3 "$HOME/SADV41/BINANCE/TOKEN/call_ai_studio.py" "${1:-Explain how AI works in a few words}"
