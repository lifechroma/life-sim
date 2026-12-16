<!-- LEARN: アプリ全体の一番外側の枠。すべてのページはこの中に表示される。 -->
<!-- LEARN: app/pages/ の中のファイルが、URL に合わせて <NuxtPage /> の場所に入る -->
<!-- LEARN: （例: "/" なら pages/index.vue、"/areas/kichijoji" なら pages/areas/[id].vue）。 -->
<template>
  <div>
    <!-- LEARN: ページが切り替わったことを、画面読み上げソフトに伝えるための部品（見た目には出ない） -->
    <NuxtRouteAnnouncer />
    <!-- LEARN: 今の URL に合ったページがここに表示される -->
    <NuxtPage />
  </div>
</template>
