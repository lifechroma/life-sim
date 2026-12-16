// LEARN: データの形（型）を読み込む
// 項目の意味は shared/types/media.ts を見る
import type { Media } from '#shared/types/media';

// 写真の固定データ。地域（app/data/areas.ts）からは、ここの id を指定して写真を使う。
// 写真を増やすときは { 〜 }, のかたまりを1つコピーして、id を他と重ならない名前にする。
export const media: Media[] = [
  {
    id: 'kichijoji',
    url: 'https://picsum.photos/seed/kichijoji-1/600/400', // seed の文字を変えると別の写真になる
    credit: 'Lorem Picsum', // 出典（技術資料の決まり）
    type: 'image',
    alt: '吉祥寺の仮の写真1',
  },
  {
    id: 'kichijoji-2',
    url: 'https://picsum.photos/seed/kichijoji-2/600/400',
    credit: 'Lorem Picsum',
    type: 'image',
    alt: '吉祥寺の仮の写真2',
  },
  {
    id: 'kichijoji-3',
    url: 'https://picsum.photos/seed/kichijoji-3/600/400',
    credit: 'Lorem Picsum',
    type: 'image',
    alt: '吉祥寺の仮の写真3',
  },
];
