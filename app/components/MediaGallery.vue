<script setup lang="ts">
// 写真を並べて表示する部品（コンポーネント）。
// 使う側では <MediaGallery :items="写真の配列">説明文</MediaGallery> のように書く。

// LEARN: 「Media」というデータの形（型）を読み込む（実際の動きには影響しない）
import type { Media } from '#shared/types/media';

// LEARN: props（親から受け取るデータ）の宣言。
// LEARN: Media[] の [] は「Media がいくつも入った配列（リスト）」という意味。
defineProps<{
  items: Media[]; // 配列なので、名前は複数形の items にする
}>();
</script>

<template>
  <div class="media-gallery">
    <ul class="media-gallery__list">
      <!-- LEARN: v-for ＝ 配列の数だけ、この <li> をくり返し作る。 -->
      <!-- LEARN: items の中身を1つずつ取り出して、item という名前で使えるようにしている。 -->
      <!-- LEARN: :key ＝ くり返した1つ1つを見分けるための目印。重ならない値（id）を入れる決まり。 -->
      <li v-for="item in items" :key="item.id" class="media-gallery__item">
        <!-- LEARN: 属性の前の「:」＝ 文字そのものではなく、データの値を入れるという意味（:src なら item.url の中身が入る） -->
        <img :src="item.url" :alt="item.alt" class="media-gallery__image" />
      </li>
    </ul>
    <div class="media-gallery__caption">
      <!-- LEARN: <slot /> ＝ 使う側が <MediaGallery>〜</MediaGallery> の間に書いた中身が、ここに差し込まれる -->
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
