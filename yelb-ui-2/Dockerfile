FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:1.25-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY startup.sh /startup.sh
RUN chmod +x /startup.sh
ENV UI_ENV=prod
CMD ["/startup.sh"]
