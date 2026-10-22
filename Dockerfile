FROM node:24.22.1-alpine AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
ENV NGINX_ENVSUBST_FILTER="^(BACKEND_URL|API_KEY)$"
COPY nginx.conf /etc/nginx/templates/default.conf.template
EXPOSE 8080
