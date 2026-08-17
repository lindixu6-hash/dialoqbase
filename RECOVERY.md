# Public Recovery Baseline

This branch is a fork-only, non-sensitive build baseline prepared for a
possible maintenance pilot. It does not restart releases or grant maintenance
authority.

## Reproducible Toolchain

- Node.js 20.19.5
- pnpm 9.15.9 for the committed lockfile v9
- frozen monorepo dependency installation
- Prisma client generation
- TypeScript and production builds for the server, UI, widget, and script

Run the same checks locally:

```bash
corepack enable
corepack prepare pnpm@9.15.9 --activate
node scripts/verify-public-recovery.mjs
PUPPETEER_SKIP_DOWNLOAD=true pnpm install --frozen-lockfile
pnpm --filter server db
pnpm build
```

## Production Boundary

Recovery CI has read-only repository permissions. It skips the Puppeteer
browser download and does not log in to Docker Hub, build or publish release
images, run database migrations, seed accounts, access hosted services, or
read repository secrets.

Authentication-default remediation remains in a separate private branch for
owner review and is intentionally excluded from this public baseline.

## Authority Boundary

The fork has zero Stars and does not inherit the upstream repository's Stars.
It is build evidence only, not proof of ownership, collaborator access,
adoption, endorsement, or a completed takeover.
