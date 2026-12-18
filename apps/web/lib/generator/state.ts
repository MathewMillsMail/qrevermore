import type {
  LocationFormat,
  QrContent,
  QrContentType,
  PixKeyType,
  SocialNetwork,
  SwissCurrency,
  VCardContent,
  WifiContent,
  WifiSecurity,
} from '@qrevermore/qr';

import {
  applyPreset,
  completeDesign,
  DEFAULT_DESIGN,
  type Design,
  type DesignPatch,
  updateDesign,
} from './design.ts';
import { addUtm, NO_UTM, type UtmTags } from './utm.ts';

/**
 * What the user typed, kept per type: switching from Wi-Fi to URL and back keeps both forms.
 * Values are the raw form strings; `contentOf()` turns the current form into engine content.
 */
export interface GeneratorState {
  type: QrContentType;
  design: Design;
  url: { url: string } & UtmTags;
  text: { text: string };
  wifi: { ssid: string; password: string; security: WifiSecurity; hidden: boolean };
  vcard: {
    firstName: string;
    lastName: string;
    organization: string;
    title: string;
    mobile: string;
    workPhone: string;
    email: string;
    website: string;
    street: string;
    postalCode: string;
    city: string;
    country: string;
    note: string;
  };
  email: { to: string; subject: string; body: string };
  sms: { number: string; message: string };
  phone: { number: string };
  whatsapp: { number: string; message: string };
  location: { query: string; format: LocationFormat };
  event: {
    title: string;
    start: string;
    end: string;
    allDay: boolean;
    location: string;
    description: string;
  };
  social: { network: SocialNetwork; handle: string };
  review: { placeId: string };
  sepa: { name: string; iban: string; bic: string; amount: string; reference: string };
  'swiss-qr-bill': {
    iban: string;
    currency: SwissCurrency;
    amount: string;
    reference: string;
    message: string;
  } & PartyFields<'creditor'> &
    PartyFields<'debtor'>;
  pix: {
    keyType: PixKeyType;
    key: string;
    name: string;
    city: string;
    amount: string;
    description: string;
    txid: string;
  };
  upi: { id: string; name: string; amount: string; note: string };
  'gs1-digital-link': {
    gtin: string;
    lot: string;
    serial: string;
    expiry: string;
    domain: string;
  };
}

/** The address of one side of a Swiss QR-bill: `creditorName`, `creditorStreet`… */
export type PartyFields<Role extends string> = Record<
  `${Role}${'Name' | 'Street' | 'Building' | 'PostalCode' | 'City' | 'Country'}`,
  string
>;

export type FormValues<T extends QrContentType> = GeneratorState[T];

export type GeneratorAction =
  | { kind: 'type'; type: QrContentType }
  | { kind: 'design'; patch: DesignPatch }
  | { kind: 'preset'; id: string }
  | { kind: 'restore'; state: GeneratorState }
  | {
      [T in QrContentType]: { kind: 'update'; type: T; patch: Partial<GeneratorState[T]> };
    }[QrContentType];

export const INITIAL_STATE: GeneratorState = {
  type: 'url',
  design: DEFAULT_DESIGN,
  url: { url: '', ...NO_UTM },
  text: { text: '' },
  wifi: { ssid: '', password: '', security: 'WPA', hidden: false },
  vcard: {
    firstName: '',
    lastName: '',
    organization: '',
    title: '',
    mobile: '',
    workPhone: '',
    email: '',
    website: '',
    street: '',
    postalCode: '',
    city: '',
    country: '',
    note: '',
  },
  email: { to: '', subject: '', body: '' },
  sms: { number: '', message: '' },
  phone: { number: '' },
  whatsapp: { number: '', message: '' },
  location: { query: '', format: 'maps' },
  event: { title: '', start: '', end: '', allDay: false, location: '', description: '' },
  social: { network: 'instagram', handle: '' },
  review: { placeId: '' },
  sepa: { name: '', iban: '', bic: '', amount: '', reference: '' },
  'swiss-qr-bill': {
    iban: '',
    currency: 'CHF',
    amount: '',
    reference: '',
    message: '',
    creditorName: '',
    creditorStreet: '',
    creditorBuilding: '',
    creditorPostalCode: '',
    creditorCity: '',
    creditorCountry: 'CH',
    debtorName: '',
    debtorStreet: '',
    debtorBuilding: '',
    debtorPostalCode: '',
    debtorCity: '',
    debtorCountry: 'CH',
  },
  pix: {
    keyType: 'phone',
    key: '',
    name: '',
    city: '',
    amount: '',
    description: '',
    txid: '',
  },
  upi: { id: '', name: '', amount: '', note: '' },
  'gs1-digital-link': { gtin: '', lot: '', serial: '', expiry: '', domain: '' },
};

export function generatorReducer(state: GeneratorState, action: GeneratorAction): GeneratorState {
  switch (action.kind) {
    case 'type':
      return state.type === action.type ? state : { ...state, type: action.type };
    case 'update':
      return { ...state, [action.type]: { ...state[action.type], ...action.patch } };
    case 'design':
      return { ...state, design: updateDesign(state.design, action.patch) };
    case 'preset':
      return { ...state, design: applyPreset(state.design, action.id) };
    case 'restore':
      return restoreState(action.state);
  }
}

/**
 * A state saved by an older version (recent codes): forms and design options added since then
 * take their defaults, so nothing reads a missing field.
 */
export function restoreState(saved: GeneratorState): GeneratorState {
  const state = { ...INITIAL_STATE, ...saved };
  for (const type of Object.keys(INITIAL_STATE) as Array<keyof GeneratorState>) {
    if (type === 'type' || type === 'design') continue;
    Object.assign(state, { [type]: { ...INITIAL_STATE[type], ...saved[type] } });
  }
  return { ...state, design: completeDesign(saved.design ?? {}) };
}

/** True while the current form has nothing typed in it: no code, no error to show yet. */
export function isBlank(state: GeneratorState): boolean {
  // Campaign tags alone are not a link.
  if (state.type === 'url') return !state.url.url.trim();
  const values = Object.entries(state[state.type]).filter(
    ([key]) =>
      ![
        'security',
        'hidden',
        'format',
        'allDay',
        'network',
        'currency',
        'creditorCountry',
        'debtorCountry',
        'keyType',
      ].includes(key),
  );
  return values.every(([, value]) => typeof value !== 'string' || !value.trim());
}

/** The current form as engine content. */
export function contentOf(state: GeneratorState): QrContent {
  switch (state.type) {
    case 'url':
      return { type: 'url', url: addUtm(state.url.url, state.url) };
    case 'text':
      return { type: 'text', text: state.text.text };
    case 'wifi': {
      const wifi: WifiContent = state.wifi;
      return { type: 'wifi', ...wifi };
    }
    case 'vcard': {
      const v = state.vcard;
      const contact: VCardContent = {
        firstName: v.firstName,
        lastName: v.lastName,
        organization: v.organization,
        title: v.title,
        phones: [
          { type: 'cell', number: v.mobile },
          { type: 'work', number: v.workPhone },
        ],
        email: v.email,
        website: v.website,
        address: { street: v.street, postalCode: v.postalCode, city: v.city, country: v.country },
        note: v.note,
      };
      return { type: 'vcard', ...contact };
    }
    case 'email':
      return { type: 'email', ...state.email };
    case 'sms':
      return { type: 'sms', ...state.sms };
    case 'phone':
      return { type: 'phone', ...state.phone };
    case 'whatsapp':
      return { type: 'whatsapp', ...state.whatsapp };
    case 'location':
      return { type: 'location', ...state.location };
    case 'event':
      return { type: 'event', ...state.event };
    case 'social':
      return { type: 'social', ...state.social };
    case 'review':
      return { type: 'review', ...state.review };
    case 'sepa':
      return { type: 'sepa', ...state.sepa };
    case 'pix':
      return { type: 'pix', ...state.pix };
    case 'upi':
      return { type: 'upi', ...state.upi };
    case 'gs1-digital-link':
      return { type: 'gs1-digital-link', ...state['gs1-digital-link'] };
    case 'swiss-qr-bill': {
      const v = state['swiss-qr-bill'];
      const party = (role: 'creditor' | 'debtor') => ({
        name: v[`${role}Name`],
        street: v[`${role}Street`],
        building: v[`${role}Building`],
        postalCode: v[`${role}PostalCode`],
        city: v[`${role}City`],
        country: v[`${role}Country`],
      });
      return { type: 'swiss-qr-bill', ...v, creditor: party('creditor'), debtor: party('debtor') };
    }
  }
}
