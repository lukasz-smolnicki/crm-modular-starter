FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
COPY apps/api/package*.json ./apps/api/

RUN npm ci

COPY . .

ENV PORT=8080
EXPOSE 8080

CMD ["npm", "run", "--workspace=apps/api", "dev"]
