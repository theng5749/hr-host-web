# hr-host-web

HTTP server that serves two download routes.

## Setup

```bash
npm install
npm start
```

## Routes

| Route | File |
|-------|------|
| `GET /download/mservices.json` | `json/mservices.json` |
| `GET /download/v5.zip` | `dist/v5.zip` |

```bash
curl -O http://localhost:3000/download/mservices.json
curl -O http://localhost:3000/download/v5.zip
```

Port: `PORT=8080 npm start`

Production: `npm run start:prod`
