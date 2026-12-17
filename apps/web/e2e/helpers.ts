import { expect, type Page } from '@playwright/test';

/** Opens the design options (already open on large screens) on a tab. */
export async function openCustomize(page: Page, tab = 'Templates', title = 'Customize') {
  // Before that, a click could be lost and the panel's first state isn't settled.
  await page.locator('[data-generator][data-interactive]').waitFor();
  const button = page.getByRole('button', { name: title, exact: true });
  if ((await button.getAttribute('aria-expanded')) === 'false') await button.click();
  await expect(page.getByTestId('customize-panel')).toBeVisible();
  await page.getByRole('tab', { name: tab, exact: true }).click();
}

/** Picks a type that is behind "More types". */
export async function pickMoreType(page: Page, name: string, more = 'More types') {
  await page.getByRole('button', { name: more }).click();
  await page.getByRole('radio', { name, exact: true }).click();
  await expect(page.getByRole('radio', { name, exact: true })).toBeChecked();
}
