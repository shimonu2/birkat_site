#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 2 ]]; then
  echo "Usage: $0 <docker_repo> <tag> [vite_api_url]"
  echo "Example: $0 shimonuziel 2026-02-17-1 /api"
  exit 1
fi

DOCKER_REPO="$1"
TAG="$2"
VITE_API_URL="${3:-/api}"
IMAGE="${DOCKER_REPO}/birkat-frontend:${TAG}"

echo "Building ${IMAGE} with VITE_API_URL=${VITE_API_URL}"
docker build \
  --build-arg VITE_API_URL="${VITE_API_URL}" \
  -t "${IMAGE}" \
  .

docker push "${IMAGE}"

echo "Done: ${IMAGE}"
