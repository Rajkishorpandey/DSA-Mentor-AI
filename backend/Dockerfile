# ==========================================
# STAGE 1: Build TypeScript Binary Assets
# ==========================================
FROM node:20-alpine AS builder

WORKDIR /usr/src/app

# Install package credentials files
COPY package.json ./

# Install development + build system dependencies
RUN npm install

# Copy source maps and local configuration registers
COPY tsconfig.json ./
COPY server.ts ./

# Compile TypeScript to pure ESModule bundle directory
RUN npm run build

# ==========================================
# STAGE 2: Secure Production Microkernel Run
# ==========================================
FROM node:20-alpine AS runner

WORKDIR /usr/src/app

ENV NODE_ENV=production
ENV PORT=5000

# Copy minimal production runtime requirements
COPY package.json ./

# Install production dependencies only (skips typescript, tsx, etc.)
RUN npm install --only=production

# Copy compiled JavaScript server code from compiler stage
COPY --from=builder /usr/src/app/dist ./dist

# Create dynamic local storage volume for persistent json database
RUN mkdir -p dist/db

EXPOSE 5000

CMD ["npm", "run", "start"]
