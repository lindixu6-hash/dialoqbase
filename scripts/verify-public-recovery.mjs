#!/usr/bin/env node

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const packageJson = JSON.parse(read("package.json"));
const workflow = read(".github/workflows/recovery-ci.yml");

assert.equal(packageJson.packageManager, "pnpm@9.15.9");
assert.deepEqual(packageJson.engines, { node: ">=20 <21" });
assert.equal(read(".nvmrc").trim(), "20.19.5");
assert.match(read("pnpm-lock.yaml"), /^lockfileVersion: '9\.0'$/m);
assert.match(workflow, /^permissions:\n  contents: read$/m);
assert.match(workflow, /PUPPETEER_SKIP_DOWNLOAD: "true"/);
assert.match(workflow, /package-manager-cache: false/);
assert.match(workflow, /pnpm install --frozen-lockfile/);
assert.match(workflow, /pnpm --filter server db/);
assert.match(workflow, /pnpm build/);
assert.doesNotMatch(
  workflow,
  /docker\/login-action|docker\/build-push-action|\bpush:\s*true\b|DOCKERHUB/
);

const actionUses = [...workflow.matchAll(/^\s*uses:\s*(\S+)/gm)].map(
  (match) => match[1]
);
assert.ok(actionUses.length > 0, "Recovery CI must use pinned actions");
for (const action of actionUses) {
  assert.match(
    action,
    /^[^@\s]+@[0-9a-f]{40}$/,
    `Action is not pinned to a full commit SHA: ${action}`
  );
}

console.log("Public recovery contract verified");
