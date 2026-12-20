# QRevermore MCP server

Lets an AI assistant make and read QR codes **on your computer**. No account, no API key, no
server: the codes are static, so the content is inside the code and it never expires.

> "Make a QR code for my Wi-Fi, network Home, password correct-horse, in emerald, and save it to my
> desktop."

By [QRevermore](https://qrevermore.com), the free QR code generator. Open source (MIT).

## Set up

You need [Node.js](https://nodejs.org) 22.12 or later.

**Claude Code**

```bash
claude mcp add qrevermore -- npx -y @qrevermore/mcp
```

**Claude Desktop, Cursor, Windsurf and others**: add this to the MCP settings file
(`claude_desktop_config.json`, `.cursor/mcp.json`…).

```json
{
  "mcpServers": {
    "qrevermore": {
      "command": "npx",
      "args": ["-y", "@qrevermore/mcp"]
    }
  }
}
```

**VS Code**: `.vscode/mcp.json`

```json
{
  "servers": {
    "qrevermore": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@qrevermore/mcp"]
    }
  }
}
```

## Tools

### `create_qr`

| Argument  | What it does                                                                       |
| --------- | ---------------------------------------------------------------------------------- |
| `content` | What the code holds: its `type` and the fields of that type                        |
| `preset`  | `soft` (default), `classic`, `emerald`, `ocean`, `plum`, `sunset`, `ink` or `dots` |
| `format`  | `png` (default) or `svg`                                                           |
| `size`    | Width in pixels, 256 to 4096 (1024 by default)                                     |
| `path`    | Saves the code in this new file. An existing file is never replaced                |

Types: `url`, `text`, `wifi`, `vcard`, `email`, `sms`, `phone`, `whatsapp`, `location`, `event`,
`social`, `review`, `sepa`, `swiss-qr-bill`, `pix`, `upi`, `gs1-digital-link`. IBANs, product numbers
and the like are checked as on the website, and every code is read back before you get it.

### `read_qr`

Reads the code in a PNG, JPEG or GIF image (`path`, or `data` in base64). It gives the content, the
signs of a phishing link, and says if the code goes through a service that can stop working.

## Privacy

The server makes no network request. What you ask for is seen by your assistant, under its own
privacy policy: think of it before you give it a Wi-Fi password.

## Development

```bash
pnpm --filter @qrevermore/mcp build
pnpm --filter @qrevermore/mcp smoke    # starts the built server and makes a code
pnpm vitest run --project mcp
```
