import { serveStdio } from '@modelcontextprotocol/server/stdio';

import { createServer } from './server.ts';

/** Set by the build, from package.json. */
declare const VERSION: string;

// Standard output carries the protocol: anything to say to a person goes to standard error.
serveStdio(() => createServer(VERSION));
