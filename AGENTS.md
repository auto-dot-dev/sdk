# @auto.dev/sdk

SDK, MCP server and CLI over the auto.dev API. One client (`src/core/client.ts`), one endpoint table (`src/core/endpoints.ts`) that the SDK, the MCP tools and the CLI all read; an endpoint's `description` is the MCP tool description and the CLI help line. One input table (`src/core/inputs.ts`) makes the CLI flags, the MCP inputs and `auto explore`; `test/cli/inputs.test.ts` holds its parameter names to the generated types.

## Types

- `src/core/types.generated.ts` is written by `pnpm generate` from `https://api.auto.dev/openapi`. Never edit it; change the converter in `scripts/openapi-to-ts.ts`.
- `src/core/types.build.ts` is by hand: the public names and shapes of `/build`'s 200 and 207. The build fields come from the generated types; the 207's vehicle and catalog do not.
- The option types taken from the generated ones are in `src/core/types.ts`. When the spec narrows or renames one, keep accepting the old form there.

## Checks and release

- `pnpm format:check && pnpm typecheck && pnpm test` is CI. `pnpm test` also typechecks `test/**/*.test.ts`, so `expectTypeOf` assertions count.
- `pnpm release` bumps, tags, pushes and publishes. It bundles the docs from `main` of the docs repo: the `version` script rebuilds `src/docs/data.ts` into the version commit, and `prepublishOnly` (docs + build) runs by itself. Needs `npm login` as a package owner.
