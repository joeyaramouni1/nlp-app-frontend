#Base stage
FROM node:17-alpine as base

WORKDIR /app

COPY package*.json ./

#Development stage
FROM base as dev

RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]

#Production stage
FROM base as prod

RUN npm ci --only=production
COPY --from=dev /app .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "start:prod"]
