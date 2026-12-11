# ==============================================================================
# Portfolio - Multi-Stage Production Dockerfile (matches MStore Nginx pattern)
# Stage 1: Build static Astro bundle
# Stage 2: Serve via lightweight Nginx on port 3000
# ==============================================================================

FROM node:22-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci --no-audit --no-fund || npm install --no-audit --no-fund

COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS final

RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 9090
CMD ["nginx", "-g", "daemon off;"]
