FROM node:24 AS build-stage

WORKDIR /usr/src/app

COPY . .

# Vite inlines env variables at build time, so this must be set before npm run build.
# A relative URL keeps requests on the same origin, which Nginx routes to the backend.
ENV VITE_BACKEND_URL=/api

RUN npm ci

RUN npm run build

FROM build-stage AS test-stage

RUN npm run test

FROM node:24 AS deploy-stage

WORKDIR /usr/src/app

RUN npm install -g serve

COPY --from=test-stage /usr/src/app/dist ./dist

CMD ["serve", "-s", "-l", "5000", "dist"]
