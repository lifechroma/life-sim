<script setup lang="ts">
// 地域詳細ページ。
// 例: /areas/kichijoji を開くと、id が 'kichijoji' の地域を表示する。
// LEARN: ファイル名の [id] の部分は、URL によって変わる場所を表す。

// LEARN: ~ は app/ フォルダのこと（~/data/areas ＝ app/data/areas.ts）
// LEARN: 地域の一覧を読み込む
import { areas } from '~/data/areas';
// LEARN: 写真の一覧を読み込む
import { media } from '~/data/media';

// LEARN: 今開いている URL の情報を取り出す（useRoute は Nuxt が用意している関数で、import なしで使える）
const route = useRoute();

// URL の id と同じ id を持つ地域を、地域の一覧から1つ探す。
// LEARN: find ＝ 配列の中から、条件に合う最初の1件を返す。見つからなければ undefined（「何もない」という値）になる。
// LEARN: (a) => a.id === route.params.id は「a という1件を受け取って、その id が URL の id と同じか調べる」小さな関数。
// LEARN: computed（コンピューテッド）＝ 元のデータ（ここでは URL）が変わると、自動で計算し直してくれる値。
const area = computed(() => areas.find((a) => a.id === route.params.id));

// この地域の写真だけを集める
// LEARN: computed で作った値の中身は、<script> の中では .value を付けて取り出す（<template> の中では不要）
const filteredMedia = computed(() => {
  const currentArea = area.value; // LEARN: 今の地域をいったん取り出す
  if (!currentArea) return []; // 地域が見つからないときは写真なし
  // LEARN: filter ＝ 配列の中から、条件に合うものだけを残した新しい配列を作る。
  // LEARN: includes ＝ 配列の中にその値が入っているか（true / false）を調べる。
  // LEARN: つまり「写真の一覧のうち、この地域の mediaIds に id が書かれている写真だけ残す」
  return media.filter((m) => currentArea.mediaIds.includes(m.id));
});
</script>

<template>
  <div class="area-detail">
    <!-- 地域が見つかったときは詳細を出し、見つからないときはメッセージを出す -->
    <!-- LEARN: v-if ＝ 条件が当てはまるときだけ表示する。当てはまらないときは v-else の方を表示する -->
    <article v-if="area" class="area-detail__content">
      <h1 class="area-detail__title">{{ area.name }}</h1>
      <p class="area-detail__catchphrase">{{ area.catchphrase }}</p>
      <p class="area-detail__tags">{{ area.tags.join(', ') }}</p>
      <!-- 画像を表示（写真が1枚もない地域では、ギャラリーごと出さない） -->
      <!-- LEARN: :items="filteredMedia" で写真の配列を MediaGallery に渡し、間に書いた <p> は説明文として差し込まれる -->
      <MediaGallery v-if="filteredMedia.length > 0" :items="filteredMedia">
        <p>{{ area.name }}の街並み（仮の写真）</p>
      </MediaGallery>
    </article>
    <p v-else class="area-detail__empty">地域が見つかりませんでした。</p>
    <!-- LEARN: NuxtLink ＝ サイト内のページへ移動するリンク（<a> の代わりに使う。ページ全体を読み込み直さないので速い） -->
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
