# Infrastructure (planned)

Deployment and operations configuration will live here. Each folder is created in its own milestone;
none of these tools are configured yet.

| Folder | Milestone contents |
| --- | --- |
| `docker/` | Dockerfiles for the client and server images. (`docker-compose.yml` will sit at the repo root.) |
| `nginx/` | Reverse proxy config: serve the built client, forward `/api` to Express. |
| `kubernetes/` | Deployments, services and ingress manifests. |
| `terraform/` | Cloud infrastructure as code. |
| `monitoring/` | Prometheus scrape config and Grafana dashboards. |

CI workflows will go in `.github/workflows/` (GitHub Actions) and a `Jenkinsfile` at the repo root.
