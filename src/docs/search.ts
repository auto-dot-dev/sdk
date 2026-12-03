/**
 * Docs search for the CLI, the local MCP server and the SDK.
 *
 * One implementation: the docs bundled into `data.ts`. The package ships no markdown files
 * (`tsup` cleans `dist/` after `build:docs`), so there is nothing on disk to read.
 */
export { type DocEntry, getAliases, getDoc, listDocs, searchDocs } from './search-portable'
