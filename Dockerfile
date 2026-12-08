FROM node:26-slim AS build
WORKDIR /src
COPY package.json .
# downloaded packages stay in the builder's cache, which the daemon's builder keeps on a self-hosted host
RUN --mount=type=cache,target=/root/.npm npm install -g "$(node -p "require('./package.json').packageManager")"
COPY . .
# the context is either the monorepo root (app in apps/web) or the standalone public export (app at the root)
RUN --mount=type=cache,target=/pnpm-store pnpm install --frozen-lockfile --store-dir /pnpm-store \
  && app=$([ -d apps/web ] && echo apps/web || echo .) && pnpm --dir "$app" build \
  && mv "$app/dist/web/browser" /html && mv "$app/default.conf.template" /default.conf.template

FROM nginxinc/nginx-unprivileged:stable-alpine
COPY --from=build /default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /html /usr/share/nginx/html
