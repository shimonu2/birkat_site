#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: $0 <tag> [docker_repo] [env_file]"
  echo "Example: $0 2026-02-17-1 shimonuziel deploy/.env.prod"
  exit 1
fi

TAG="$1"
DOCKER_REPO="${2:-shimonuziel}"
ENV_FILE="${3:-deploy/.env.prod}"
COMPOSE_FILE="deploy/docker-compose.frontend.prod.yml"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Missing env file: $ENV_FILE"
  echo "Copy deploy/.env.prod.example to $ENV_FILE and edit values first."
  exit 1
fi

export BIRKAT_TAG="$TAG"
export DOCKER_REPO

docker compose --env-file "$ENV_FILE" -f "$COMPOSE_FILE" pull frontend
docker compose --env-file "$ENV_FILE" -f "$COMPOSE_FILE" up -d frontend
docker compose --env-file "$ENV_FILE" -f "$COMPOSE_FILE" ps

echo "Deployed ${DOCKER_REPO}/birkat-frontend:${TAG}"
