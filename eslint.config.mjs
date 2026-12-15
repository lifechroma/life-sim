// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs';

export default withNuxt({
  rules: {
    // 書式は Prettier に任せる（<img /> の書き方で Prettier とぶつかるため）
    'vue/html-self-closing': 'off',
  },
});
