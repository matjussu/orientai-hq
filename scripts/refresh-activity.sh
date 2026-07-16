#!/bin/bash
# Regenere content/activity.json depuis GitHub (gh CLI authentifie requis).
# Usage : pnpm refresh (ou bash scripts/refresh-activity.sh) puis commit.
set -euo pipefail
cd "$(dirname "$0")/.."

OUT="content/activity.json"
TMP=$(mktemp)

fetch_repo() {
  local repo="$1"
  gh pr list -R "matjussu/$repo" --state all --limit 25 \
    --json number,title,state,mergedAt,url \
    | python3 -c "
import json, sys
prs = json.load(sys.stdin)
for p in prs:
    p['repo'] = '$repo'
print(json.dumps(prs))
"
}

BACK=$(fetch_repo "OrientAI")
FRONT=$(fetch_repo "OrientAI_Platform")

python3 - "$BACK" "$FRONT" > "$TMP" <<'EOF'
import json, subprocess, sys
back = json.loads(sys.argv[1])
front = json.loads(sys.argv[2])
prs = back + front
prs.sort(key=lambda p: (p.get("mergedAt") or "9999"), reverse=True)
# tri : ouvertes d'abord (mergedAt None -> "9999"), puis mergees recentes
now = subprocess.run(["date", "-u", "+%Y-%m-%dT%H:%M:%SZ"], capture_output=True, text=True).stdout.strip()
print(json.dumps({"genere_le": now, "prs": prs}, ensure_ascii=False, indent=1))
EOF

mv "$TMP" "$OUT"
echo "OK: $OUT regenere ($(python3 -c "import json;print(len(json.load(open('$OUT'))['prs']))") PRs)"
