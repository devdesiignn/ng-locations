import { execSync } from "node:child_process";

// Fails if the published package grows past the limit, e.g. if source maps are switched back on.
const LIMIT_KB = 250;

const output = JSON.parse(execSync("npm pack --dry-run --json --ignore-scripts", { encoding: "utf8" }));
// npm prints an array or an object keyed by package name, depending on its version.
const [pack] = Object.values(output);
const sizeKb = pack.unpackedSize / 1000;

console.log(`Unpacked size: ${sizeKb.toFixed(1)} KB (limit ${LIMIT_KB} KB)`);
if (!(sizeKb <= LIMIT_KB)) {
  console.error("Package is too large. Reduce it, or raise LIMIT_KB if the growth is intended.");
  process.exit(1);
}
