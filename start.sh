#!/bin/bash
set -e
cd "$(dirname "$0")"
for folder in backend frontend/bookapp; do
  if [ ! -d "$folder/node_modules" ]; then
    (cd "$folder" && npm ci --no-audit --no-fund)
  fi
done
export PORT=$(node -e 'const net=require("net");function check(p){const s=net.createServer();s.once("error",()=>check(0));s.listen(p,"127.0.0.1",()=>{console.log(s.address().port);s.close()})}check(5000)')
export VITE_API_PORT="$PORT"
node backend/Server.js &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
for i in {1..30}; do
  if curl --noproxy '*' -fs "http://127.0.0.1:$PORT/" >/dev/null; then
    cd frontend/bookapp
    node node_modules/vite/bin/vite.js --host 127.0.0.1
    exit 0
  fi
  kill -0 "$server" 2>/dev/null || exit 1
  sleep .5
done
echo 'Check MongoDB and try again.'
exit 1
