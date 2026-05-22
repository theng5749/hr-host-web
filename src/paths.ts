import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, "..");

export const MSERVICES_JSON = path.join(PROJECT_ROOT, "json", "mservices.json");
export const V5_ZIP = path.join(PROJECT_ROOT, "dist", "v5.zip");
