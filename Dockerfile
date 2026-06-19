# ==========================================
# STAGE 1: Compilation Build Container
# ==========================================
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Install dependencies first for build layer caching
COPY package.json package-lock.json* ./
RUN npm install

# Copy source maps and project files
COPY tsconfig.json ./
COPY vite.config.ts ./
COPY index.html ./
COPY src ./src
COPY assets ./assets

# Build compiled HTML/JS/CSS assets into /dist
RUN npm run build

# ==========================================
# STAGE 2: Alpine Nginx Production Static Container
# ==========================================
FROM nginx:stable-alpine

# Set clean, compressed Nginx server configurator
COPY nginx.conf /etc/nginx/nginx.conf

# Copy compiled assets from build container to webserver workspace
COPY --from=builder /usr/src/app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
