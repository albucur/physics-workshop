#!/bin/bash
# usage: runall.sh <site dir> <outfile>
cd "$1"; : > "$2"
for t in tools/test_*.py; do
  s=$(date +%s)
  out=$(source /workspace/pw-venv/bin/activate; timeout 900 python $t 2>&1 | tail -15)
  echo "=== $t ($(( $(date +%s)-s ))s)" >> "$2"; echo "$out" >> "$2"
done
echo ALLDONE >> "$2"
