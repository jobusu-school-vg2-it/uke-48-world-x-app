# Dependencies
FROM node:26-alpine AS deps

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci


# Build
FROM deps AS builder

COPY . .

# SvelteKit validates dynamic env vars during route analysis; real credentials
# are provided to the running container by Compose, not the build context.
RUN DB_ROOT_PASSWORD=build-only DB_USER=build-only DB_PASSWORD=build-only npm run build


# Production
FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=builder /app/build ./build

EXPOSE 3000

USER node

CMD ["node", "build"]