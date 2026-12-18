import { encodeMatrix, sceneToSvg } from '@qrevermore/qr';
import { describe, expect, it } from 'vitest';

import { kitCodeWidth, kitScene, kitsFor, type KitSettings } from './kit.ts';
import { INITIAL_STATE } from './state.ts';

const words = {
  wifiTitle: 'Wi-Fi',
  wifiSubtitle: 'Scan',
  network: 'Network',
  password: 'Password',
};
const settings: KitSettings = {
  kit: 'wifi-card',
  headline: 'Scan me',
  subline: '',
  showPassword: true,
  sheetSize: 40,
  stickerSize: 50,
  stickerShape: 'round',
  paper: 'a4',
  bleed: false,
};
const matrix = encodeMatrix('WIFI:T:WPA;S:Home;P:secret;;');
const texts = (svg: string) => [...svg.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);

describe('print kits', () => {
  it('draws round stickers with the call to action on the ring, whatever the frame', () => {
    const framed = {
      ...INITIAL_STATE,
      design: { ...INITIAL_STATE.design, frame: { text: 'Menu', color: '#7c2d12' } },
    };
    const round = { ...settings, kit: 'stickers' as const };
    const { page, code } = kitScene(framed, matrix, '', round, words);
    expect(code.width).toBe(code.height);
    expect(sceneToSvg(page)).toContain('>Menu</textPath>');
    expect(kitCodeWidth(code, round)).toBe(50);

    const square = { ...round, stickerShape: 'square' as const, stickerSize: 30 as const };
    const plain = kitScene(INITIAL_STATE, matrix, '', square, words);
    expect(sceneToSvg(plain.page)).not.toContain('textPath');
    expect(kitCodeWidth(plain.code, square)).toBe(30);
  });

  it('offers the Wi-Fi card and business card only for their types', () => {
    expect(kitsFor('wifi')).toEqual(['wifi-card', 'table-tent', 'sheet', 'stickers']);
    expect(kitsFor('vcard')).toEqual(['business-card', 'table-tent', 'sheet', 'stickers']);
    expect(kitsFor('url')).toEqual(['table-tent', 'sheet', 'stickers']);
  });

  it('prints the network and, when asked, the password', () => {
    const state = {
      ...INITIAL_STATE,
      type: 'wifi' as const,
      wifi: { ssid: 'Home', password: 'secret', security: 'WPA' as const, hidden: false },
    };
    const lines = (showPassword: boolean) =>
      texts(sceneToSvg(kitScene(state, matrix, '', { ...settings, showPassword }, words).page));
    expect(lines(true)).toEqual(['Wi-Fi', 'Scan', 'Network', 'Home', 'Password', 'secret']);
    expect(lines(false)).toEqual(['Wi-Fi', 'Scan', 'Network', 'Home']);
  });

  it('puts the contact on the business card and sizes the code for the guide', () => {
    const state = {
      ...INITIAL_STATE,
      type: 'vcard' as const,
      vcard: {
        ...INITIAL_STATE.vcard,
        firstName: 'Sara',
        organization: 'Élan',
        website: 'https://elan.example',
      },
    };
    const { page, code } = kitScene(
      state,
      matrix,
      '',
      { ...settings, kit: 'business-card' },
      words,
    );
    expect(texts(sceneToSvg(page))).toEqual(['Sara', 'Élan', 'elan.example']);
    expect(kitCodeWidth(code, { ...settings, kit: 'business-card' })).toBe(34);
    expect(kitCodeWidth(code, { ...settings, kit: 'sheet', sheetSize: 25 })).toBe(25);
    expect(kitCodeWidth(code, { ...settings, kit: 'table-tent' })).toBe(76);
  });
});
