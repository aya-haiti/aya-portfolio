import fs from "node:fs";
import path from "node:path";

/**
 * Returns the public URL if the file exists in /public, otherwise undefined.
 * Used at build time so a missing CV or certificate never produces a broken link.
 */
export function publicFile(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    return fs.existsSync(path.join(process.cwd(), "public", url.replace(/^\//, ""))) ? url : undefined;
  } catch {
    return undefined;
  }
}
