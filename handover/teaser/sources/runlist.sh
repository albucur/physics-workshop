#!/bin/bash
cd /workspace/teaser-build/new-site; : > /workspace/teaser-build/new-results2.txt
for t in "$@"; do s=$(date +%s); out=$(source /workspace/pw-venv/bin/activate; timeout 1200 python tools/$t 2>&1 | tail -12); echo "=== $t ($(( $(date +%s)-s ))s)" >> /workspace/teaser-build/new-results2.txt; echo "$out" >> /workspace/teaser-build/new-results2.txt; done
echo ALLDONE >> /workspace/teaser-build/new-results2.txt
