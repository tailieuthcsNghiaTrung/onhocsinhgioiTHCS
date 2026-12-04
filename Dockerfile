# ==============================================================================
# Stage 1: Build frontend (Vite) & compile native addons (better-sqlite3)
# ==============================================================================
FROM node:22-slim AS builder
WORKDIR /app

# Build tools for native better-sqlite3 addon
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

COPY package.json ./
RUN npm install --no-audit --no-fund

COPY . .
RUN npm run build

# Keep the already-installed dependencies. npm prune was failing during Render's image build.

# ==============================================================================
# Stage 2: Lightweight production runtime for Render Free (512MB RAM)
# ==============================================================================
FROM node:22-slim AS runner
WORKDIR /app

# Install only g++ (C++17) and python3 for Themis-compatible judge
RUN apt-get update && apt-get install -y --no-install-recommends \
    g++ \
    python3 \
    && rm -rf /var/lib/apt/lists/*

# Copy production node_modules and built frontend
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Copy server code, seed data, and Firebase config required at runtime
COPY --from=builder /app/server.ts ./server.ts
COPY --from=builder /app/server ./server
COPY --from=builder /app/src/data ./src/data
COPY --from=builder /app/firebase-applet-config.json ./firebase-applet-config.json
COPY --from=builder /app/tsconfig.json ./tsconfig.json

# Preserve the existing SQLite judge cache included in the project
COPY --from=builder /app/data ./data

# Render Free (512MB RAM) optimization settings
ENV NODE_ENV=production
ENV NODE_OPTIONS="--max-old-space-size=256"
ENV JUDGE_CPP_OPT="-O1"
ENV JUDGE_MEM_LIMIT_MB="192"
ENV JUDGE_PY_MEM_LIMIT_MB="256"
ENV JUDGE_COMPILE_TIMEOUT_MS="10000"
ENV PORT=10000

EXPOSE 10000

CMD ["npx", "tsx", "server.ts"]
