// Nuxt の設定ファイル。
// ここを変えたら、npm run dev を一度止めて起動し直すと確実に反映される。
// LEARN: Nuxt ＝ このアプリの土台になっているフレームワーク。
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // LEARN: 追加機能（モジュール）。@nuxt/eslint は ESLint の設定を自動で用意してくれる
  modules: ['@nuxt/eslint'],
  // LEARN: どの時点の Nuxt の動き方に合わせるか。基本的に変えない
  compatibilityDate: '2025-07-15',
  // LEARN: 開発中に画面の下に出る、Nuxt の調査用ツールを使う
  devtools: { enabled: true },
  app: {
    head: {
      // 全ページ共通の <html lang> と <title>
      htmlAttrs: { lang: 'ja' },
      title: '住みたい地域さがし',
    },
  },
  // 全ページに読み込む CSS
  // LEARN: ~ は app/ フォルダのこと
  css: ['~/assets/styles/main.scss'],
  // Playwright の設定と E2E テストも型チェックの対象にする
  typescript: {
    nodeTsConfig: {
      compilerOptions: { types: ['node'] },
      include: ['../playwright.config.ts', '../tests/e2e/**/*'],
    },
  },
});
