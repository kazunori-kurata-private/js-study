#!/bin/bash
REPO_DIR=$(cd "$(dirname "$0")/.." && pwd)
LINE="source \"$REPO_DIR/scripts/aliases.sh\""
TARGET="${HOME}/.bashrc"

if grep -qF "$LINE" "$TARGET" 2>/dev/null; then
  echo "すでに設定済みです: $TARGET"
else
  echo "$LINE" >> "$TARGET"
  echo "追加しました: $TARGET"
fi

echo "有効にするには: source $TARGET"
