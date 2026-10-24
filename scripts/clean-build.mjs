// Runs before `npm run build`. Clears the previous production build so Next.js does not have to
// delete it itself: on Windows (especially in OneDrive folders) that fails with EPERM on old route
// folders. The dev server's own output (.next/dev) and the build cache (.next/cache) are kept.

import { existsSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const dir = join(import.meta.dirname, "..", ".next");
const keep = new Set(["dev", "cache"]);

if (existsSync(dir)) {
  for (const entry of readdirSync(dir)) {
    if (!keep.has(entry)) rmSync(join(dir, entry), { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}
