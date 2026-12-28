/// <reference types="vite/client" />
import { describe, it, expect } from "vitest";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { getAllStatesInfo } from "@/functions";

// IDs are stored by users, so once published they must never change or disappear.
// ids.lock.json records every published ID (ID -> "State" or "State/LGA", for readability).
// The lock is append-only: `npm run ids:update` adds new IDs but never rewrites existing ones.
// Removing an entry on purpose (e.g. an abolished LGA) means editing the lock by hand.
const LOCK_PATH = fileURLToPath(new URL("./ids.lock.json", import.meta.url));
const UPDATE = import.meta.env.MODE === "update-ids";

function currentIds(): Map<string, string> {
  const ids = new Map<string, string>();
  for (const state of getAllStatesInfo()) {
    ids.set(state.id, state.name);
    for (const lga of state.lgas) ids.set(lga.id, `${state.name}/${lga.name}`);
  }
  return ids;
}

function readLock(): Record<string, string> {
  return existsSync(LOCK_PATH) ? JSON.parse(readFileSync(LOCK_PATH, "utf8")) : {};
}

describe("ID stability", () => {
  const current = currentIds();
  const lock = readLock();

  if (UPDATE) {
    it("adds new IDs to the lock", () => {
      const next = { ...lock };
      for (const [id, label] of current) if (!(id in next)) next[id] = label;
      writeFileSync(LOCK_PATH, JSON.stringify(next, null, 2) + "\n");
    });
    return;
  }

  it("keeps every locked ID, under the same state", () => {
    const stateOf = (label: string) => label.split("/")[0];
    const problems: string[] = [];
    for (const [id, label] of Object.entries(lock)) {
      const now = current.get(id);
      if (!now) problems.push(`${label} (${id}) was removed or its ID changed`);
      else if (stateOf(now) !== stateOf(label)) problems.push(`${label} (${id}) moved to ${now}`);
    }
    expect(
      problems,
      "Published IDs must never change. Restore them, or edit tests/ids.lock.json by hand if the removal is intentional.",
    ).toEqual([]);
  });

  it("has every current ID in the lock", () => {
    const missing = [...current].filter(([id]) => !(id in lock)).map(([id, label]) => `${label} (${id})`);
    expect(missing, "New IDs found. Run `npm run ids:update` to add them to tests/ids.lock.json.").toEqual([]);
  });
});
