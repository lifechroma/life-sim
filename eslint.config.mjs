// @ts-check
// LEARN: ↑ この JavaScript ファイルも TypeScript と同じように型のチェックをする、という目印（1行目に置く）

// ESLint の設定ファイル。npm run lint で確認、npm run lint:fix で直せるものは自動で直す。
// LEARN: ESLint ＝ コードの書き方の間違いや、よくないクセを見つけてくれる道具。

// LEARN: Nuxt が自動で作る基本の設定を読み込む（.nuxt/ フォルダは npm install や npm run dev のときに作られる）
import withNuxt from './.nuxt/eslint.config.mjs';

// LEARN: 基本の設定に、このプロジェクト独自のルールを上乗せする
export default withNuxt({
  rules: {
    // 書式は Prettier に任せる（<img /> の書き方で Prettier とぶつかるため）
    'vue/html-self-closing': 'off',
  },
});
