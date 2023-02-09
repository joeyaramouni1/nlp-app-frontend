FROM node:17-alpine as base

WORKDIR /app

COPY package.json .

FROM base AS dev
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]


FROM base AS prod
COPY server.js .
RUN npm install --production
COPY . .
EXPOSE 3000
CMD sh -c "npm run build && npm run start:prod"