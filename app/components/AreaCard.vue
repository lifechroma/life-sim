<script setup lang="ts">
import type { Area } from '#shared/types/area';
defineProps<{
  area: Area;
}>();

const emit = defineEmits<{
  select: [id: string];
}>();
</script>

<template>
  <article class="area-card">
    <h2 class="area-card__name">
      <button
        type="button"
        class="area-card__button"
        @click="emit('select', area.id)"
      >
        {{ area.name }}
      </button>
    </h2>
    <p class="area-card__catchphrase">{{ area.catchphrase }}</p>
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
