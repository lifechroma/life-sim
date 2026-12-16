// LEARN: データの形（型）を読み込む
// 項目の意味は shared/types/area.ts を見る
import type { Area } from '#shared/types/area';

// 地域の固定データ（W4でAPIから取るように変える）
// 地域を増やすときは { 〜 }, のかたまりを1つコピーして中身を書き換える。
// - id は URL に使われる（例: /areas/kichijoji）ので、半角英数字で他と重ならないようにする
// - thumbnailMediaId と mediaIds には、app/data/media.ts にある写真の id を書く
// LEARN: export ＝ 他のファイルから import して使えるようにする、という意味。
// LEARN: const ＝ 名前（areas）に別のものを入れ直さない変数。
// LEARN: : Area[] ＝「Area の形をしたデータが並んだ配列」という決まり。項目の書き忘れや打ち間違いがあるとエディタが教えてくれる。
// LEARN: [ ] が配列（リスト）、{ } が1件分のデータ（オブジェクト）。
export const areas: Area[] = [
  {
    id: 'kichijoji',
    name: '吉祥寺',
    prefecture: '東京都',
    // catchphrase: '公園とカフェがそろう街',
    tags: ['カフェが多い', '公園が近い', '駅が近い'],
    rentAverage: 90000,
    thumbnailMediaId: 'kichijoji',
    mediaIds: ['kichijoji', 'kichijoji-2', 'kichijoji-3'],
  },
  {
    id: 'fussa',
    name: '福生',
    prefecture: '東京都',
    catchphrase: 'アメリカンな街',
    tags: ['アメリカン', '米軍基地が近い'],
    rentAverage: 70000,
    thumbnailMediaId: 'fussa',
    mediaIds: [],
  },
  {
    id: 'kawagoe',
    name: '川越',
    prefecture: '埼玉県',
    catchphrase: '小江戸の街',
    tags: ['歴史的建造物が多い', '観光地', '自然が多い'],
    rentAverage: 60000,
    thumbnailMediaId: 'kawagoe',
    mediaIds: [],
  },
  {
    id: 'kawasaki',
    name: '川崎',
    prefecture: '神奈川県',
    catchphrase: '工業地帯の街',
    tags: ['工業地帯', '工場夜景', '駅が近い', 'カフェが多い'],
    rentAverage: 80000,
    thumbnailMediaId: 'kawasaki-thumb',
    mediaIds: [],
  },
  {
    id: 'yokohama',
    name: '横浜',
    prefecture: '神奈川県',
    catchphrase: '港町の街',
    tags: ['港町', '観光地', '駅が近い', 'カフェが多い'],
    rentAverage: 85000,
    thumbnailMediaId: 'yokohama-thumb',
    mediaIds: [],
  },
];
