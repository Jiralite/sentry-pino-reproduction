# Sentry Pino Reproduction

> [!WARNING]
> This repository will be removed after use.

## Versions

- Node.js 22.18.0
- @sentry/node 10.20.0
- pino 9.14.0
  - pino 10+ is unsupported[^1]

## Begin

1. Populate the data source name in source/sentry.ts
2. `pnpm run start`.

[^1]: https://docs.sentry.io/platforms/javascript/guides/node/configuration/integrations/pino/#supported-versions
