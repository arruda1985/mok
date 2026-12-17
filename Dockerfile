# docker build -t mok \
#   --build-arg VITE_SUPABASE_URL=https://api.sun7.cloud \
#   --build-arg VITE_SUPABASE_ANON_KEY=... .
FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG VITE_SUPABASE_URL
ARG VITE_SUPABASE_ANON_KEY
RUN test -n "$VITE_SUPABASE_URL" && test -n "$VITE_SUPABASE_ANON_KEY" \
    || (echo "Faltam VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY (--build-arg)" >&2; exit 1)
RUN npm run build

FROM nginx:alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
