# Yelb UI 2 (React)

This is a React-based reimplementation of the Yelb UI, providing the same functionality as the original Angular version.

## Features

- Vote for restaurants (IHOP, Chipotle, Outback, Buca di Beppo)
- View voting results as a pie chart
- Display page views and app server hostname

## Tech Stack

- React 18
- Vite (build tool)
- Recharts (pie chart)
- Nginx (production server)

## Development

```bash
npm install
npm run dev
```

The dev server proxies `/api` requests to `http://localhost:4567`.

## Build

```bash
npm run build
```

## Docker

```bash
docker build -t yelb-ui-2 .
docker run -p 80:80 -e YELB_APPSERVER_ENDPOINT=http://yelb-appserver:4567 yelb-ui-2
```

## Environment Variables

- `YELB_APPSERVER_ENDPOINT`: Backend API endpoint (default: `http://yelb-appserver:4567`)
- `SEARCH_DOMAIN`: DNS search domain for ECS service discovery
