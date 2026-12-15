<script setup lang="ts">
// 地域の一覧を読み込む
import { areas } from '~/data/areas';
// 写真の一覧を読み込む
import { media } from '~/data/media';

const route = useRoute();
const area = computed(() => areas.find((a) => a.id === route.params.id));

// この地域の写真だけを集める
const filteredMedia = computed(() => {
  const currentArea = area.value; // 今の地域をいったん取り出す
  if (!currentArea) return []; // 地域が見つからないときは写真なし
  return media.filter((m) => currentArea.mediaIds.includes(m.id));
});
</script>

<template>
  <div class="area-detail">
    <article v-if="area" class="area-detail__content">
      <h1 class="area-detail__title">{{ area.name }}</h1>
      <p class="area-detail__catchphrase">{{ area.catchphrase }}</p>
      <p class="area-detail__tags">{{ area.tags.join(', ') }}</p>
      <!-- 画像を表示 -->
      <MediaGallery v-if="filteredMedia.length > 0" :items="filteredMedia">
        <p>{{ area.name }}の街並み（仮の写真）</p>
      </MediaGallery>
    </article>
    <p v-else class="area-detail__empty">地域が見つかりませんでした。</p>
    <NuxtLink to="/" class="area-detail__back">一覧へ戻る</NuxtLink>
  </div>
</template>

<style scoped lang="scss">
// 地域詳細ページ。クラス名は本家 BEM（Block = area-detail）。
// 幅と余白は一覧ページ（area-list）とそろえる。スマホ幅を基本に書く（モバイルファースト）。
.area-detail {
  max-width: 40rem; // PC で横に広がりすぎないようにする
  margin-inline: auto;
  padding: var(--space-md);

  &__content {
    margin-bottom: var(--space-lg);
  }

  &__title {
    margin-bottom: var(--space-sm);
    font-size: var(--font-size-xl);
  }

  &__catchphrase {
    font-size: var(--font-size-lg);
  }

  &__tags {
    margin-top: var(--space-sm);
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
  }

  // 見つからないとき（一覧ページの0件表示と同じ見た目）
  &__empty {
    padding: var(--space-lg);
    color: var(--color-text-muted);
    text-align: center;
  }

  &__back {
    color: var(--color-accent);

    &:focus-visible {
      outline: 2px solid var(--color-accent);
      outline-offset: 2px;
    }
  }
}
</style>
