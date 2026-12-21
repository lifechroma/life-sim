// 地域の絞り込み（Vue に依存しない計算。composable・テストから呼ぶ）
import type { Area } from '#shared/types/area';

// タグの一致のさせ方（'all'＝選んだタグをすべて持つ、'any'＝どれかを持つ）
export type MatchMode = 'all' | 'any';

// LEARN: ---- 関数の書き方（ヒント） ----
// LEARN: 形：export function 関数名(引数名: 型, 引数名: 型): 戻り値の型 { … }
// LEARN:   ( ) の中 … 呼ぶ側から受け取る値。「名前: 型」をカンマで区切って並べる
// LEARN:   ) の後ろの「: 型」… この関数が返す値の型
// LEARN:   { } の中 … 計算して、return で結果を返す
// LEARN: 例1（W1 の toggleTag）：文字を1つ受け取り、何も返さない
// LEARN:   function toggleTag(tag: string) { … }
// LEARN: 例2：数を2つ受け取り、足した数を返す
// LEARN:   export function add(a: number, b: number): number {
// LEARN:     return a + b;
// LEARN:   }
// LEARN:   呼ぶ側：const total = add(2, 3); // total は 5

// LEARN:   引数1：地域の配列        → 型は Area の配列
// LEARN:   引数2：選択中のタグ      → 型は 文字列の配列
// LEARN:   引数3：一致のさせ方      → 型は MatchMode
// LEARN:   戻り値：絞り込んだ地域の配列
export function filterAreas(
  areas: Area[],
  selectedTags: string[],
  mode: MatchMode
): Area[] {
  return areas;
}
// LEARN: TODO ③ 中身はあとで書く（今は 引数1 をそのまま return しておけば型チェックが通る）
