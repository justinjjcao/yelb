FROM node:22-slim AS builder
LABEL maintainer="massimo@it20.info"

WORKDIR /app

RUN npm install -g @angular/cli@18

COPY clarity-seed-newfiles/package.json ./
RUN npm install --legacy-peer-deps

COPY clarity-seed-newfiles/ ./

RUN npm run build -- --configuration=production --output-path=dist/prod
RUN npm run build -- --configuration=development --output-path=dist/dev

FROM nginx:1.28
LABEL maintainer="massimo@it20.info"

WORKDIR /
ADD startup.sh startup.sh

ENV UI_ENV=prod

RUN chmod +x startup.sh

# Angular 18 outputs to browser subdirectory
COPY --from=builder /app/dist/prod/browser /clarity-seed/prod/dist
COPY --from=builder /app/dist/dev/browser /clarity-seed/dev/dist
COPY --from=builder /app/dist/prod/browser /clarity-seed/test/dist

CMD ["./startup.sh"]
