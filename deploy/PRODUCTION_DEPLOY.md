# Production Dockerization + Deploy (Linux)

## 1) What was added
- `Dockerfile` (multi-stage: build with Node, serve with Nginx)
- `deploy/nginx/default.conf` (SPA routing + mobile entry support)
- `deploy/docker-compose.frontend.prod.yml` (frontend production service)
- `deploy/.env.prod.example` (deployment variables)
- `deploy/scripts/init-git-and-push.sh`
- `deploy/scripts/build-and-push-image.sh`
- `deploy/scripts/deploy-update-frontend.sh`

## 2) Create a new git project and push this code
From project root:

```bash
./deploy/scripts/init-git-and-push.sh git@github.com:<ORG_OR_USER>/<NEW_REPO>.git main
```

## 3) Build and push Docker image
Login first:

```bash
docker login
```

Build + push:

```bash
./deploy/scripts/build-and-push-image.sh <DOCKER_REPO> <TAG> /api
```

Example:

```bash
./deploy/scripts/build-and-push-image.sh shimonuziel 2026-02-17-1 /api
```

## 4) Linux server deploy/update
Copy repo (or at least `deploy/`) to your Linux server.

Create env file once:

```bash
cp deploy/.env.prod.example deploy/.env.prod
# edit values in deploy/.env.prod
```

Deploy a tag:

```bash
./deploy/scripts/deploy-update-frontend.sh 2026-02-17-1 shimonuziel deploy/.env.prod
```

## 5) Integrating with your existing production stack
Your existing compose has this frontend image format:
`$DOCKER_REPO/birkat-frontend:$BIRKAT_TAG`

That is exactly what these scripts produce and deploy.

If your backend is already exposed behind the same domain/proxy, keep `VITE_API_URL=/api`.

## 6) Notes
- Container serves static frontend on port `80` internally.
- Compose maps `${FRONTEND_PORT}` (default `5174`) -> container `80`.
- Mobile redirect/page files are included in the same built image (`/mobile/mobile_index.html`).
