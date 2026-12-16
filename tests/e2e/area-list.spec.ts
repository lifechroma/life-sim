import { test, expect } from '@playwright/test';

test('トップページに「地域一覧」の見出しが表示される', async ({ page }) => {
  await page.goto('/');

  // LEARN: 「getByRole」＝ 画面上の部品を、役割（role）で探す
  // LEARN: 「heading」＝ 見出しの部品（h1, h2, h3, …）
  // LEARN: 「name」＝ 見出しの中の文字列
  await expect(page.getByRole('heading', { name: '地域一覧' })).toBeVisible();
});
