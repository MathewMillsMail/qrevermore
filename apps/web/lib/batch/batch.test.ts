import { describe, expect, it } from 'vitest';

import { NO_UTM } from '../generator/utm.ts';
import { contentOf, MAX_ROWS, planBatch, slug } from './batch.ts';
import { detectSeparator, parseCsv } from './csv.ts';
import { crc32, zip } from './zip.ts';

describe('parseCsv', () => {
  it('reads quotes, doubled quotes, line breaks in quotes and CRLF', () => {
    expect(parseCsv('a,"b, c","say ""hi"""\r\n"multi\nline",x,\r\n\r\n')).toEqual([
      ['a', 'b, c', 'say "hi"'],
      ['multi\nline', 'x', ''],
    ]);
  });

  it('guesses the separator and drops the byte order mark', () => {
    expect(detectSeparator('url;name\nx;y')).toBe(';');
    expect(detectSeparator('url\tname')).toBe('\t');
    expect(detectSeparator('just one column')).toBe(',');
    expect(parseCsv('﻿url;nom\nqrevermore.com;Accueil')).toEqual([
      ['url', 'nom'],
      ['qrevermore.com', 'Accueil'],
    ]);
  });
});

describe('planBatch', () => {
  it('uses the header to find the link, the name and the caption', () => {
    const plan = planBatch('Name,URL,Caption\nTable 1,qrevermore.com/t1,Table 1\n,example.com\n');
    expect(plan.header).toBe(true);
    expect(plan.rows.map((r) => [r.line, r.name, r.caption])).toEqual([
      [2, 'table-1', 'Table 1'],
      [3, 'example-com', ''],
    ]);
    expect(plan.rows[0]?.result).toMatchObject({
      status: 'ready',
      payload: 'https://qrevermore.com/t1',
    });
  });

  it('reads a plain list, makes names unique and reports bad rows', () => {
    const plan = planBatch('Hello there\nHello there\nhttps://exa mple.com\n');
    expect(plan.header).toBe(false);
    expect(plan.rows.map((r) => r.name)).toEqual(['hello-there', 'hello-there-2', 'exa-mple-com']);
    expect(plan.rows[2]?.result).toMatchObject({
      status: 'ready',
      payload: 'https://exa mple.com',
    });
  });

  it('takes a second column as the file name and stops at the limit', () => {
    const lines = Array.from({ length: MAX_ROWS + 3 }, (_, i) => `qrevermore.com/${i},Code ${i}`);
    const plan = planBatch(lines.join('\n'));
    expect(plan.rows).toHaveLength(MAX_ROWS);
    expect(plan.skipped).toBe(3);
    expect(plan.rows[0]?.name).toBe('code-0');
  });

  it('tags links from the utm columns, then from the tags of the whole batch', () => {
    const tags = { ...NO_UTM, utmSource: 'table-tent', utmCampaign: 'summer' };
    const payloads = (csv: string, all = NO_UTM) =>
      planBatch(csv, all).rows.map((r) => (r.result.status === 'ready' ? r.result.payload : null));
    const csv = 'url,UTM_Source,utm_campaign\na.com/1,flyer,spring\na.com/2,,\nHello,flyer,x\n';
    expect(payloads(csv)).toEqual([
      'https://a.com/1?utm_source=flyer&utm_medium=qr&utm_campaign=spring',
      'https://a.com/2',
      'Hello',
    ]);
    expect(payloads(csv, tags)).toEqual([
      'https://a.com/1?utm_source=flyer&utm_medium=qr&utm_campaign=spring',
      'https://a.com/2?utm_source=table-tent&utm_medium=qr&utm_campaign=summer',
      'Hello',
    ]);
    // File names and captions come from the link itself, not from its tags.
    expect(planBatch('a.com/1', tags).rows[0]?.name).toBe('a-com-1');
  });

  it('makes product codes from a gtin column', () => {
    const plan = planBatch(
      'name,GTIN,lot,expiry,url\nJam,9520123456788,A1,2027-03-31,\n,9520123456789,,,\nSite,,,,a.com\nNone,,,,\n',
    );
    expect(plan.header).toBe(true);
    expect(plan.rows.map((r) => r.name)).toEqual(['jam', '9520123456789', 'site', 'none']);
    expect(plan.rows[0]?.result).toMatchObject({
      status: 'ready',
      payload: 'https://id.gs1.org/01/09520123456788/10/A1?17=270331',
    });
    expect(plan.rows[1]?.result).toMatchObject({ status: 'error', code: 'INVALID_GTIN' });
    expect(plan.rows[2]?.result).toMatchObject({ status: 'ready', payload: 'https://a.com' });
    expect(plan.rows[3]?.result).toMatchObject({ status: 'blank' });
    // A column of numbers without a header stays what it is: text.
    expect(planBatch('9520123456788').rows[0]?.result).toMatchObject({ payload: '9520123456788' });
  });

  it('turns links into link codes and the rest into text', () => {
    expect(contentOf(' qrevermore.com/menu ')).toEqual({ type: 'url', url: 'qrevermore.com/menu' });
    expect(contentOf('WIFI:T:WPA;S:Home;P:x;;')).toEqual({
      type: 'text',
      text: 'WIFI:T:WPA;S:Home;P:x;;',
    });
    expect(slug('Café « Été » №1 — https://x')).toBe('cafe-ete-no1-https-x');
  });
});

describe('zip', () => {
  it('computes the standard CRC-32', () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926);
  });

  it('writes a stored archive with UTF-8 names that unzip reads', async () => {
    const { execFileSync } = await import('node:child_process');
    const { mkdtempSync, rmSync, writeFileSync } = await import('node:fs');
    const { tmpdir } = await import('node:os');
    const { join } = await import('node:path');
    const archive = zip(
      [
        { name: 'café.svg', data: new TextEncoder().encode('<svg/>') },
        { name: 'b.txt', data: new Uint8Array([1, 2, 3]) },
      ],
      new Date(2026, 11, 6, 13, 30, 10),
    );
    const dir = mkdtempSync(join(tmpdir(), 'zip-'));
    try {
      writeFileSync(join(dir, 'a.zip'), archive);
      // Python's zipfile checks the CRCs and honors the UTF-8 name flag.
      const listing = execFileSync('python3', [
        '-c',
        'import sys,zipfile;z=zipfile.ZipFile(sys.argv[1]);assert z.testzip() is None;print("|".join(f"{i.filename}={z.read(i).hex()}" for i in z.infolist()))',
        join(dir, 'a.zip'),
      ]).toString();
      expect(listing.trim()).toBe('café.svg=3c7376672f3e|b.txt=010203');
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
