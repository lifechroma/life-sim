<script setup lang="ts">
// トップページ（URL が "/" のときに表示される）。地域の一覧とタグでの絞り込み。

// LEARN: ~ は app/ フォルダのこと（~/data/areas ＝ app/data/areas.ts）
import { areas } from '~/data/areas';

// すべての地域のタグを1つの箱に集め、同じタグは1つだけ残して、一覧にする
// LEARN: 1. areas.flatMap((area) => area.tags) … 各地域の tags を取り出し、1本の配列につなげる
// LEARN:    （例: ['カフェが多い', '公園が近い', 'カフェが多い', ...]）
// LEARN: 2. new Set(...) … Set は「同じ値を1つしか持てない箱」。ここで重複が消える
// LEARN: 3. [...] … Set を、ふつうの配列に戻す（... は「中身を1つずつ取り出して並べる」という書き方）
const allTags = [...new Set(areas.flatMap((area) => area.tags))];

// クリックするたびに追加・削除されるタグの箱
// LEARN: ref（レフ）＝ 中身が変わると、画面も自動で書き換わる値。ref<string[]>([]) は「文字列の配列で、最初は空っぽ」という意味。
// LEARN: <script> の中では selectedTags.value で中身を読み書きする（<template> の中では .value は不要）。
const selectedTags = ref<string[]>([]);

// タグボタンが押されたときに呼ばれる
// LEARN: 押されたタグを tag として受け取る。
function toggleTag(tag: string) {
  // LEARN: もし selectedTags にこの tag が含まれていたら
  if (selectedTags.value.includes(tag)) {
    // LEARN: 取り除く
    // LEARN: filter ＝ 条件に合うものだけを残す。「押されたタグ以外（!== は「等しくない」）」を残す＝押されたタグが消える
    selectedTags.value = selectedTags.value.filter((t) => t !== tag);
  } else {
    // LEARN: 含まれていなければ加える
    // LEARN: push ＝ 配列の最後に1つ追加する
    selectedTags.value.push(tag);
  }
}

// 絞り込み
// 選んだタグを「すべて」持っている地域だけを残す（AND 条件）。
// タグを何も選んでいないときは、全地域が表示される。
// LEARN: every ＝ 配列のすべてが条件に合えば true。選んだタグが0個のときは常に true になる。
// LEARN: computed ＝ selectedTags が変わるたびに、自動で計算し直してくれる値。
const filteredAreas = computed(() => {
  return areas.filter((area) => {
    return selectedTags.value.every((tag) => area.tags.includes(tag));
  });
});

// リセット
// LEARN: 空の配列を入れ直すと、選択がすべて外れる
function resetSelectedTags() {
  selectedTags.value = [];
}

// 地域詳細へ移動する
// AreaCard から select の合図が来たときに呼ばれ、地域の id を受け取る
function goToAreaDetail(id: string) {
  // LEARN: Nuxt のページ遷移 API を使って、地域詳細ページへ移動する
  // LEARN: `〜${id}〜` はバッククォート（`）で囲んだ文字列で、${ } の中に変数の値を埋め込める
  // LEARN: （id が 'kichijoji' なら '/areas/kichijoji' になる）
  navigateTo(`/areas/${id}`);
}
</script>

<template>
  <div class="area-list">
    <h1 class="area-list__title">地域一覧</h1>

    <!-- タグの選択（押すたびに選択・解除が切り替わる） -->
    <!-- LEARN: v-for ＝ allTags の数だけボタンをくり返し作る。:key はくり返しを見分ける目印。 -->
    <!-- LEARN: :class="{ クラス名: 条件 }" ＝ 条件が true のときだけ、そのクラスを付ける（選ばれたタグの色を変える）。 -->
    <!-- LEARN: :aria-pressed ＝ 画面読み上げソフトに「押されている状態か」を伝える。 -->
    <!-- LEARN: @click ＝ 押されたときに toggleTag を呼ぶ。 -->
    <ul class="area-list__tags">
      <li v-for="tag in allTags" :key="tag">
        <button
          type="button"
          class="area-list__tag-button"
          :class="{
            'area-list__tag-button--active': selectedTags.includes(tag),
          }"
          :aria-pressed="selectedTags.includes(tag)"
          @click="toggleTag(tag)"
        >
          {{ tag }}
        </button>
      </li>
    </ul>

    <!-- 選択されたタグ（見出しとリセットボタンを1行に並べる） -->
    <div class="area-list__selected-header">
      <p class="area-list__selected-label">選択されたタグ</p>
      <!-- 選択解除ボタン（何も選んでいないときは押せない） -->
      <!-- LEARN: :disabled ＝ 条件が true のときボタンを押せなくする。ここでは配列の長さ（length）が0のとき -->
      <button
        type="button"
        class="area-list__reset-button"
        :disabled="selectedTags.length === 0"
        @click="resetSelectedTags"
      >
        リセット
      </button>
    </div>
    <ul class="area-list__selected-tags">
      <li
        v-for="tag in selectedTags"
        :key="tag"
        class="area-list__selected-tag"
      >
        {{ tag }}
      </li>
    </ul>

    <!-- 絞り込み後の地域一覧 -->
    <!-- LEARN: v-if / v-else ＝ 0件ならメッセージ、1件以上なら一覧、のどちらか片方だけを表示する -->
    <p v-if="filteredAreas.length === 0" class="area-list__empty">
      条件に合う地域が見つかりませんでした。
    </p>

    <ul v-else class="area-list__areas">
      <li v-for="area in filteredAreas" :key="area.id">
        <!-- カードが押されたら、その地域の詳細ページへ移動する -->
        <!-- LEARN: :area で地域データをカードに渡し、カードが押されたら（@select）goToAreaDetail が id 付きで呼ばれる -->
        <AreaCard :area="area" @select="goToAreaDetail" />
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
// 地域一覧ページ。クラス名は本家 BEM（Block = area-list）。
// スマホ幅を基本に書く（モバイルファースト）。PC 向けの切り替えは W2 で mixin を用意してから足す。
.area-list {
  max-width: 40rem; // PC で横に広がりすぎないようにする
  margin-inline: auto;
  padding: var(--space-md);

  &__title {
    margin-bottom: var(--space-lg);
    font-size: var(--font-size-xl);
    text-align: center;
  }

  // タグの選択ボタン（チップ型。折り返して並べる）
  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-sm);
    margin-bottom: var(--space-lg);
    list-style: none;
  }

  &__tag-button {
    padding: var(--space-xs) var(--space-md);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-full);
    background-color: var(--color-bg);
    color: var(--color-text);
    font-size: var(--font-size-sm);
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid var(--color-accent);
      outline-offset: 2px;
    }

    &--active {
      border-color: var(--color-accent);
      background-color: var(--color-accent);
      color: var(--color-on-accent);
    }
  }

  // 選択されたタグ
  &__selected-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm);
    margin-bottom: var(--space-xs);
  }

  &__selected-label {
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
    font-weight: bold;
  }

  // タグのボタンと同じチップ型で、控えめな見た目にする
  &__reset-button {
    padding: 0 var(--space-sm);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-full);
    background-color: var(--color-bg);
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
    cursor: pointer;

    &:focus-visible {
      outline: 2px solid var(--color-accent);
      outline-offset: 2px;
    }

    // 何も選んでいないときは押せないことが分かる見た目にする
    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }

  &__selected-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs) var(--space-sm);
    min-height: 1.5em; // 何も選んでいないときに下の一覧が上下に動かないようにする
    margin-bottom: var(--space-lg);
    list-style: none;
  }

  &__selected-tag {
    color: var(--color-text-muted);
    font-size: var(--font-size-sm);
  }

  // 0件のとき
  &__empty {
    padding: var(--space-lg);
    color: var(--color-text-muted);
    text-align: center;
  }

  // 地域の一覧（並べ方だけを持つ。カード1枚の見た目は AreaCard.vue）
  &__areas {
    display: grid;
    gap: var(--space-md);
    list-style: none;
  }
}
</style>
