import { test, expect } from '@playwright/test';

test('カードを押すと詳細ページに移る', async ({ page }) => {
  await page.goto('/');

  // LEARN: 「吉祥寺」ボタンをクリックする
  await page.getByRole('button', { name: '吉祥寺' }).click();

  // LEARN: URL が /areas/kichijoji に変わったことを確認する
  await expect(page).toHaveURL('/areas/kichijoji');

  // LEARN: 詳細ページに「吉祥寺」の見出しが表示されることを確認する
  await expect(page.getByRole('heading', { name: '吉祥寺' })).toBeVisible();
});

test('存在しない ID を開くと、見つからないことを伝える', async ({ page }) => {
  // LEARN: 存在しない ID の URL に直接アクセスする
  await page.goto('/areas/xxxxx');

  // LEARN: 「地域が見つかりませんでした。」と表示されることを確認する
  await expect(page.getByText('地域が見つかりませんでした。')).toBeVisible();
});
