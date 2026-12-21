#!/bin/bash
# Deploy das páginas d'O Melhor Ano (stack própria). Não mexe no site
# principal; a API (inscrição, check-in e painel) sobe com o deploy dele.
set -euo pipefail
cd "$(dirname "$0")"

STACK=omelhorano
IMAGE=omelhorano:latest

docker build -t "$IMAGE" .
docker stack deploy --resolve-image never -c docker-compose.yml "$STACK"
docker service update --force --image "$IMAGE" "${STACK}_omelhorano"
