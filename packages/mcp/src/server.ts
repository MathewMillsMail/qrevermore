import { MAX_PNG_SIZE, PRESETS } from '@qrevermore/qr';
import { analyze } from '@qrevermore/qr/reader';
import { type CallToolResult, McpServer } from '@modelcontextprotocol/server';
import { z } from 'zod';

import { contentSchema } from './content.ts';
import { createCode, FORMATS, saveFile } from './create.ts';
import { decodeImage } from './image.ts';
import { describe, readImage } from './read.ts';

const PRESET_IDS = PRESETS.map((preset) => preset.id) as [string, ...string[]];

/** An error the assistant can act on (a wrong IBAN, a missing file…). */
const failure = (error: unknown): CallToolResult => ({
  isError: true,
  content: [{ type: 'text', text: error instanceof Error ? error.message : String(error) }],
});

export function createServer(version: string): McpServer {
  const server = new McpServer(
    { name: 'qrevermore', title: 'QRevermore', version, websiteUrl: 'https://qrevermore.com' },
    {
      instructions:
        'Makes and reads QR codes on this computer, offline. Codes are static: the content is inside the code, so it never expires and can’t be changed afterwards.',
    },
  );

  server.registerTool(
    'create_qr',
    {
      title: 'Create a QR code',
      description:
        'Makes a static QR code as a PNG or SVG image: link, text, Wi-Fi, contact card, email, SMS, phone, WhatsApp, location, event, social profile, Google review, SEPA, Swiss QR-bill, Pix, UPI or GS1 product. The code is read back before it is returned. Give `path` to save it as a file.',
      inputSchema: z.object({
        content: contentSchema,
        preset: z
          .enum(PRESET_IDS)
          .default('soft')
          .describe('Colors and shapes. Ignored for a Swiss QR-bill, whose look is standard'),
        format: z.enum(FORMATS).default('png'),
        size: z.number().int().min(256).max(MAX_PNG_SIZE).default(1024).describe('Width in pixels'),
        path: z
          .string()
          .optional()
          .describe(
            'New file to write, ending with .png or .svg. Existing files are never replaced',
          ),
      }),
      annotations: {
        readOnlyHint: false,
        destructiveHint: false,
        idempotentHint: false,
        openWorldHint: false,
      },
    },
    async ({ content, preset, format, size, path }): Promise<CallToolResult> => {
      try {
        const { svg, png } = createCode(content, { preset, size });
        const result: CallToolResult['content'] = [];
        if (path) {
          const file = await saveFile(path, format, format === 'svg' ? svg : png);
          result.push({ type: 'text', text: `Saved to ${file}` });
        }
        if (format === 'png') {
          result.push({ type: 'image', data: png.toString('base64'), mimeType: 'image/png' });
        } else if (!path) result.push({ type: 'text', text: svg });
        return { content: result };
      } catch (error) {
        return failure(error);
      }
    },
  );

  server.registerTool(
    'read_qr',
    {
      title: 'Read a QR code',
      description:
        'Reads the QR code in a PNG, JPEG or GIF image and says what it holds, whether the link looks like phishing, and whether it depends on a service that can stop working. Nothing is opened or sent.',
      inputSchema: z.object({
        path: z.string().optional().describe('Image file on this computer'),
        data: z.string().optional().describe('The image in base64, instead of a path'),
      }),
      outputSchema: z.object({
        text: z.string(),
        kind: z.string(),
        url: z.string().nullable(),
        safety: z.object({
          level: z.enum(['ok', 'caution', 'danger']),
          signs: z.array(z.string()),
          brand: z.string().optional(),
        }),
        durability: z.object({
          status: z.enum(['dynamic', 'shortener', 'link', 'self-contained']),
          service: z.string().optional(),
          host: z.string().optional(),
        }),
      }),
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async ({ path, data }): Promise<CallToolResult> => {
      try {
        if (!path === !data) throw new Error('Give either `path` or `data`.');
        const image = path
          ? await readImage(path)
          : Buffer.from((data ?? '').replace(/^data:[^,]*,/, ''), 'base64');
        const text = decodeImage(image);
        if (text === null) throw new Error('No QR code found in this image.');
        const result = analyze(text);
        return {
          content: [{ type: 'text', text: describe(result) }],
          structuredContent: { ...result },
        };
      } catch (error) {
        return failure(error);
      }
    },
  );

  return server;
}
