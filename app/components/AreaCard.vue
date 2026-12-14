<script setup lang="ts">
import type { Area } from '#shared/types/area';
defineProps<{
  area: Area;
}>();
</script>

<template>
  <article class="area-card">
    <h2 class="area-card__name">{{ area.name }}</h2>
    <p class="area-card__catchphrase">{{ area.catchphrase }}</p>
    <p class="area-card__tags">{{ area.tags.join(', ') }}</p>
  </article>
</template>

<style scoped lang="scss">
// 地域カード1枚の見た目。クラス名は本家 BEM（Block = area-card）。
// 並べ方（grid・すき間）は親の index.vue が持ち、ここではカードの中だけを決める。
.area-card {
  padding: var(--space-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-surface);
  text-align: center;

  &__name {
    margin-bottom: var(--space-xs);
    font-size: var(--font-size-lg);
  }

  &__tags {
    margin-top: var(--space-sm);
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
  }
}
</style>
