# terbit.sh "pesan"
cd /home/claude/jelajahkelas.github.io && git add -A . && v=$(grep -o "app.js?v=[0-9]*" index.html|head -1|cut -d= -f2) && sed -i "s/?v=$v\b/?v=$((v+1))/g" index.html && sv=$(grep -oP "SW_V = \K\d+" sw.js) && sed -i "s/SW_V = $sv/SW_V = $((sv+1))/" sw.js
echo "{\"v\":$((v+1))}" > versi.json
node --check app.js && node --check sw.js || exit 1
git add -A . && git commit -qm "$1

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01CYnEYfHgLVhLvxdkxWB87V" && git pull -q --rebase github main && git push -q github main; h=$(git rev-parse --short=7 HEAD)
for i in $(seq 40); do s=$(gh api "repos/jelajahkelas/jelajahkelas.github.io/actions/runs?per_page=1" --jq '.workflow_runs[0]|.head_sha[0:7]+" "+.status+" "+(.conclusion//"")'); [[ "$s" == "$h completed"* ]] && break; sleep 8; done; echo $h "|" $s
