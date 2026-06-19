# DSA System Production Deployment Guide

This guide details the steps and best practices required to package, deploy, scale, and maintain the application in production environments using the generated Docker microservices setup.

---

## 1. Architectural Architecture Overview

The system runs on as a highly scalable microservice layout divided into two isolated components communicating over a secure Docker virtual bridge network:

```
                  ┌───────────────────────────────┐
                  │          Web Browser          │
                  └───────────────┬───────────────┘
                                  │
                                  │ HTTPS (Port 443)
                                  ▼
      ┌───────────────────────────────────────────────────────┐
      │                      Host Machine                     │
      │                                                       │
      │  ┌──────────────────────┐   Reverse   ┌────────────┐  │
      │  │  Frontend Container  ├─────────────►│  Backend   │  │
      │  │   (Nginx, Port 80)   │    Proxy    │ (Port 5000)│  │
      │  └──────────┬───────────┘   Filters   └──────┬─────┘  │
      │             │                                │        │
      │             ▼                                ▼        │
      │      [index.html / CSS]               [JSON Database /│
      │                                       Persistent Dist]│
      └───────────────────────────────────────────────────────┘
```

- **Frontend Container (Nginx Server):** Serves compiled static React + Vite HTML/JS resource indices directly. Port 80 inside the container wraps paths, catching client-side Router routes securely (`try_files $uri /index.html`) and reverse-tunnel proxies all paths starting with `/api/` to the `backend` server.
- **Backend Container (Express Rest Server):** Runs an active Node process listening on port 5000. Reads and persists data schemas regarding sandbox metrics, custom problems list registrations, and topic hour configs directly inside the mounted Docker volume to maintain durable states.

---

## 2. System Requirements & Prerequisites

Ensure the target host virtual machine (such as AWS EC2, Google Cloud Compute Engine, DigitalOcean Droplet, or Linode) meets the following recommendations:

- **OS:** Linux (Ubuntu 22.04 LTS or alpine-based server recommended)
- **Engine:** Docker Engine v20.10+
- **Composition:** Docker Compose v2.0+
- **Specs:** 1 vCPU, 1GB RAM minimum (2GB RAM recommended for compiling Vite assets in-container)

---

## 3. Launching Locally & Staging Testing

To spin up the system locally or inside a staging VPC for verification:

### Step 1: Clone/Extract the Project directory
Navigate to the root directory where `docker-compose.yml` resides:
```bash
cd /path/to/project
```

### Step 2: Build and Launch Containers
Trigger Docker Compose to build both microservice layers from source cache registries and start daemon threads:
```bash
docker compose up -d --build
```

### Step 3: Verify Running Status
Ensure both services are initialized successfully:
```bash
docker compose ps
```
*Expected Output:*
```
NAME                  IMAGE                    COMMAND                  SERVICE             CREATED             STATUS              PORTS
dsa_mentor_backend    project-backend          "docker-entrypoint.s…"   backend             10 seconds ago      Up 10 seconds       0.0.0.0:5000->5000/tcp, :::5000->5000/tcp
dsa_mentor_frontend   project-frontend         "/docker-entrypoint.…"   frontend            10 seconds ago      Up 10 seconds       0.0.0.0:3000->80/tcp, :::3000->80/tcp
```

### Step 4: Access Platforms
- Open your browser to `http://localhost:3000` to interact with the React interface.
- Query `http://localhost:5000/api/health` to returns the backend system health clearance payload.

To close down the stack:
```bash
docker compose down
```

---

## 4. Production Hardening Checklist

Before exposing the services to public traffic, implement these security measures:

### A. Setup SSL and HTTPS using Nginx Host Proxy
Never expose port 3000 or 5000 directly. Install an Nginx instance or Caddy server on the host machine to handle SSL termination using Let's Encrypt:

1. **Install Certbot:**
   ```bash
   sudo apt update
   sudo apt install certbot python3-certbot-nginx
   ```
2. **Configure reverse-proxy routing `/etc/nginx/sites-available/default`:**
   ```nginx
   server {
       listen 80;
       server_name dsamentor.yourdomain.com;

       location / {
           proxy_pass http://127.0.0.1:3000; # Pass to frontend container
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```
3. **Trigger SSL Generation:**
   ```bash
   sudo certbot --nginx -d dsamentor.yourdomain.com
   ```

### B. Configure Safe Database Backups
Because our production backend uses light persistent JSON datastores in `backend-data` volume, backing up datasets is straightforward:

Create a simple cron job on the host machine to package backups daily:
```bash
#!/bin/bash
BACKUP_DIR="/var/backups/dsa_mentor"
mkdir -p $BACKUP_DIR
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

# Archive the docker volume path directories
sudo tar -czf "$BACKUP_DIR/db_backup_$TIMESTAMP.tar.gz" /var/lib/docker/volumes/project_backend-data/_data

# Delete backups older than 30 days
find $BACKUP_DIR -type f -name "*.tar.gz" -mtime +30 -delete
```

### C. Restrict Port Exposures
Update host firewall rules (UFW or Cloud Security Groups) to **only allow public traffic on port 80 and 443**. Ports 3000 and 5000 are used internally and should be locked to localhost loopbacks to prevent unauthorized API requests.

---

## 5. Cloud Platform Integrations

Our standard microservice architecture easily deploys to modern cloud services:

### AWS (ECS / Fargate or Co-pilot)
Use AWS Copilot or ECS task definitions to deploy these images:
1. Push `backend` and `frontend` images to Amazon ECR.
2. Configure a Task Definition containing both containers.
3. Hook up ECS Service behind an Application Load Balancer (ALB) forwarding traffic to Port 80 on the frontend.

### GCP Cloud Run
Deploy with serverless scaling directly:
1. Build and push both images to Artifact Registry.
2. Deploy the `backend` as a private Cloud Run service.
3. Deploy the `frontend`, configuring the environment variable (or Nginx rewrite rules) to target your live Cloud Run API gateway.
