<script setup lang="ts">
// 地域カード1枚分の部品（コンポーネント）。
// 使う側（index.vue）では <AreaCard :area="..." @select="..." /> のように書く。
// LEARN: ※ app/components/ に置いた部品は、Nuxt が自動で読み込むので import しなくても使える。

// LEARN: 「Area」というデータの形（型）を読み込む。#shared は プロジェクト直下の shared/ フォルダのこと。
// LEARN: import type は「型だけ」を読み込む書き方で、実際の画面の動きには影響しない。
import type { Area } from '#shared/types/area';

// LEARN: props（プロップス）＝ 親から受け取るデータ。
// LEARN: ここでは「area という名前で、Area の形をしたデータを1つ受け取る」と宣言している。
// LEARN: 受け取った area は、下の <template> の中でそのまま area.name のように使える。
defineProps<{
  area: Area;
}>();

// カードが押されたら、親へ select の合図を地域の id 付きで送る
// LEARN: emit（エミット）＝ 子から親へ「何かが起きたよ」と知らせるしくみ。
// LEARN: ここでは「select という合図を、地域の id（文字列）を1つ付けて送れる」と宣言している。
// LEARN: 親側では @select="関数名" と書くと、合図が来たときにその関数が呼ばれる。
const emit = defineEmits<{
  select: [id: string];
}>();
</script>

<template>
  <article class="area-card" data-testid="area-card">
    <h2 class="area-card__name">
      <!-- LEARN: @click ＝ クリックされたときに実行する処理。ここでは親へ select の合図と、この地域の id を送る -->
      <button
        type="button"
        class="area-card__button"
        @click="emit('select', area.id)"
      >
        <!-- LEARN: {{ }} の中に書いた値が、そのまま文字として画面に出る -->
        {{ area.name }}
      </button>
    </h2>
    <p class="area-card__catchphrase">{{ area.catchphrase }}</p>
    <!-- LEARN: join(', ') ＝ 配列の中身を「, 」でつないで1つの文字列にする（例: ['A', 'B'] → "A, B"） -->
    <p class="area-card__tags">{{ area.tags.join(', ') }}</p>
  </article>
</template>

<style scoped lang="scss">
// 地域カード1枚の見た目。クラス名は本家 BEM（Block = area-card）。
// 並べ方（grid・すき間）は親の index.vue が持ち、ここではカードの中だけを決める。
//
// 押せるのは地域名のボタンだけ（<button> の中に見出しや段落は入れられないため）。
// ボタンの ::after をカード全体に広げて、カードのどこを押してもボタンを押したことにする。
.area-card {
  position: relative; // ボタンの ::after を広げる範囲を、このカードにする
  padding: var(--space-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-surface);
  text-align: center;

  // カード全体が押せることを、マウスを乗せたときの枠の色で伝える
  &:hover {
    border-color: var(--color-accent);
  }

  &__name {
    margin-bottom: var(--space-xs);
    font-size: var(--font-size-lg);
  }

  // ボタンの見た目は見出しの文字のまま（ブラウザ標準のボタンの見た目を消す）
  &__button {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;

    // 押せる範囲をカード全体に広げる
    &::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: var(--radius-md);
    }

    // キーボードで選んだときは、カード全体に枠を出す
    &:focus-visible {
      outline: none;

      &::after {
        outline: 2px solid var(--color-accent);
        outline-offset: 2px;
      }
    }
  }

  &__tags {
    margin-top: var(--space-sm);
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
  }
}
</style>
