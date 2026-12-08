import { defineConfig } from 'vitest/config';

// specs run in UTC on every machine, as in CI
process.env['TZ'] = 'UTC';

// Node 25+ defines a Web Storage global that is undefined without --localstorage-file and shadows the test environment's localStorage
const inherited = process.env['NODE_OPTIONS'];
const flag = '--no-experimental-webstorage';
process.env['NODE_OPTIONS'] = inherited != null && inherited !== '' ? `${inherited} ${flag}` : flag;

export default defineConfig({});
