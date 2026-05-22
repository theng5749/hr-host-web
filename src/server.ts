import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import http from "node:http";
import type { IncomingMessage, ServerResponse } from "node:http";
import { MSERVICES_JSON, V5_ZIP } from "./paths.js";

const PORT = Number(process.env.PORT) || 3001;

type FileRoute = {
  filePath: string;
  contentType: string;
  filename: string;
};

const routes: Record<string, FileRoute> = {
  "/download/mservices.json": {
    filePath: MSERVICES_JSON,
    contentType: "application/json",
    filename: "mservices.json",
  },
  "/download/v5.zip": {
    filePath: V5_ZIP,
    contentType: "application/zip",
    filename: "v5.zip",
  },
};

async function sendFile(res: ServerResponse, route: FileRoute): Promise<void> {
  try {
    await stat(route.filePath);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("File not found");
    return;
  }

  res.writeHead(200, {
    "Content-Type": route.contentType,
    "Content-Disposition": `attachment; filename="${route.filename}"`,
  });

  createReadStream(route.filePath).pipe(res);
}

function handleRequest(req: IncomingMessage, res: ServerResponse): void {
  if (req.method !== "GET") {
    res.writeHead(405, { "Content-Type": "text/plain" });
    res.end("Method not allowed");
    return;
  }

  const url = req.url?.split("?")[0] ?? "";
  const route = routes[url];

  if (!route) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
    return;
  }

  sendFile(res, route).catch((err: unknown) => {
    console.error(err);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "text/plain" });
    }
    res.end("Internal server error");
  });
}

http.createServer(handleRequest).listen(PORT, () => {
  console.log(`Download server: http://localhost:${PORT}`);
  console.log(`  GET /download/mservices.json`);
  console.log(`  GET /download/v5.zip`);
});
