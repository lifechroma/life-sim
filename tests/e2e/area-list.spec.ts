import { test, expect } from '@playwright/test';

test('トップページに「地域一覧」の見出しが表示される', async ({ page }) => {
  await page.goto('/');

  // LEARN: 「getByRole」＝ 画面上の部品を、役割（role）で探す
  // LEARN: 「heading」＝ 見出しの部品（h1, h2, h3, …）
  // LEARN: 「name」＝ 見出しの中の文字列
  await expect(page.getByRole('heading', { name: '地域一覧' })).toBeVisible();
});

test('タグを選ぶと、そのタグを持つ地域だけに絞り込まれる', async ({ page }) => {
  await page.goto('/');

  // LEARN: 「getByTestId」＝ data-testid という属性で部品を探す
  // LEARN: 「toHaveCount」＝ 数が指定した個数であることを確認する
  await expect(page.getByTestId('area-card')).toHaveCount(5);

  // LEARN: 「カフェが多い」ボタンをクリックする
  await page.getByRole('button', { name: 'カフェが多い' }).click();

  // LEARN: 「カフェが多い」タグがついたカードだけが表示されること（カードの個数が3件であること）を確認する
  await expect(page.getByTestId('area-card')).toHaveCount(3);

  // LEARN: 押したボタンの aria-pressed が "true" か確かめる
  await expect(
    page.getByRole('button', { name: 'カフェが多い' })
  ).toHaveAttribute('aria-pressed', 'true');
});

test('リセットを押すと全件に戻り、リセットボタンが押せないこと', async ({
  page,
}) => {
  await page.goto('/');

  // LEARN: カードの個数が5件であることを確認する
  await expect(page.getByTestId('area-card')).toHaveCount(5);

  // LEARN: 「カフェが多い」ボタンをクリックする
  await page.getByRole('button', { name: 'カフェが多い' }).click();

  // LEARN: 「カフェが多い」タグがついたカードだけが表示されること（カードの個数が3件であること）を確認する
  await expect(page.getByTestId('area-card')).toHaveCount(3);

  // LEARN: 押したボタンの aria-pressed が "true" か確かめる
  await expect(
    page.getByRole('button', { name: 'カフェが多い' })
  ).toHaveAttribute('aria-pressed', 'true');

  // LEARN: 「リセット」ボタンをクリックする
  await page.getByRole('button', { name: 'リセット' }).click();

  // LEARN: カードが全件（5件）に戻ったか確かめる
  await expect(page.getByTestId('area-card')).toHaveCount(5);

  // LEARN: 「リセット」ボタンがtoBeDisabled()（押せない状態か確かめる）であることを確認する
  await expect(page.getByRole('button', { name: 'リセット' })).toBeDisabled();
});
