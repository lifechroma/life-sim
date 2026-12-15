<script setup lang="ts">
import type { Media } from '#shared/types/media';

defineProps<{
  items: Media[]; // Media の配列。名前も複数形の items にする
}>();
</script>

<template>
  <div class="media-gallery">
    <ul class="media-gallery__list">
      <li v-for="item in items" :key="item.id" class="media-gallery__item">
        <img :src="item.url" :alt="item.alt" class="media-gallery__image" />
      </li>
    </ul>
    <div class="media-gallery__caption">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
// 写真の並び（ギャラリー）。クラス名は本家 BEM（Block = media-gallery）。
// スマホでは1列、画面が広いと自動で2列以上に並ぶ（メディアクエリなしで切り替わる）。
.media-gallery {
  margin-top: var(--space-lg);

  &__list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
    gap: var(--space-sm);
    list-style: none;
  }

  // 写真の大きさがばらばらでも、同じ比率（3:2）の枠に収める
  &__image {
    display: block;
    width: 100%;
    aspect-ratio: 3 / 2;
    border-radius: var(--radius-md);
    object-fit: cover;
    background-color: var(--color-surface); // 読み込み中に枠が見えるようにする
  }

  // 親から slot で渡された説明
  &__caption {
    margin-top: var(--space-sm);
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
  }
}
</style>
