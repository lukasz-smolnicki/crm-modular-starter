FROM node:20-alpine AS build
WORKDIR /repo

COPY package*.json ./
COPY apps/web/package*.json ./apps/web/
RUN npm ci

COPY . .

RUN mkdir -p apps/web/public

RUN cd apps/web && npx next build

FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080
ENV HOSTNAME=0.0.0.0

COPY --from=build /repo/apps/web/.next/standalone ./
COPY --from=build /repo/apps/web/.next/static ./apps/web/.next/static
COPY --from=build /repo/apps/web/public ./apps/web/public

EXPOSE 8080
CMD ["node", "server.js"]
