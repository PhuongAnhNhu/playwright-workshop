import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {

  await page.goto('http://localhost:3000/kontakt');
  await page.getByLabel('Name').fill('Max Mustermann');
  await page.getByRole('textbox', { name: 'E-Mail' }).fill('phuonganh@gmail.com');
  await page.getByRole('listbox').selectOption('Red');
  await page.getByLabel('Kategorie').click();
  await page.getByRole('option', { name: 'Privat' }).click();
  await page.getByLabel('Datum').fill('2017-01-01');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Absenden' }).click();
  await page.pause();
  await expect(page.getByTestId('result-name')).toHaveText('Max Mustermann');
  await expect(page.getByTestId('result-email')).toHaveText('phuonganh@gmail.com');
  await expect(page.getByTestId('result-category')).toHaveText('Max Mustermann');
  await expect(page.getByTestId('result-date')).toHaveText('Max Mustermann');
  await expect(page.getByTestId('result-colors')).toHaveText('Max Mustermann');
  await expect(page.getByTestId('result-agree')).toHaveText('Max Mustermann');
  await page.pause();
});

