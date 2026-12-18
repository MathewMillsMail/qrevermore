/** Pictures shown by install dialogs, made by scripts/app-screenshots.ts. */
export const APP_SCREENSHOTS = {
  phone: { form: 'narrow', width: 780, height: 1600 },
  desktop: { form: 'wide', width: 1280, height: 800 },
} as const;

export const screenshotPath = (locale: string, device: keyof typeof APP_SCREENSHOTS) =>
  `/screenshots/${locale}-${device}.webp`;
