#!/bin/bash
cd /Users/jsq/projects/skadi-hello-world
PROMPT=$(cat /tmp/cursor-prompt.txt)
exec cursor-agent -f "$PROMPT"