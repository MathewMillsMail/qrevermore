#!/usr/bin/env node
// Starts the built server as an assistant would, over standard input and output, and makes one
// code. An argument runs another copy, such as the one installed from the npm archive.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.resolve(process.argv[2] ?? path.join(root, 'dist/index.js'));
const client = new Client({ name: 'smoke', version: '1.0.0' });
await client.connect(new StdioClientTransport({ command: process.execPath, args: [file] }));
const result = await client.callTool({
  name: 'create_qr',
  arguments: { content: { type: 'url', url: 'https://qrevermore.com' } },
});
await client.close();
if (result.isError || !JSON.stringify(result.content).includes('image/png')) {
  console.error(result);
  process.exit(1);
}
console.warn('mcp: the server starts and makes a code.');
