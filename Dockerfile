# Etapa 1: Build da aplicacao React + Vite
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi

COPY index.html tsconfig.json vite.config.ts ./
COPY src ./src

RUN npm run build

# Etapa 2: Imagem final enxuta servida via Nginx (non-root)
FROM nginx:1.27-alpine AS production

RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

RUN chown -R nginx:nginx /usr/share/nginx/html /var/cache/nginx /var/log/nginx /etc/nginx/conf.d \
  && touch /var/run/nginx.pid \
  && chown -R nginx:nginx /var/run/nginx.pid

USER nginx

EXPOSE 8090

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8090/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
