// 02 · 03 · 04 장면이 함께 쓰는 층 그림 설정: 「월 보고서」와 「창고 재고 보고」가 「재고 현황」 먹지를 가리킨다.
import { DATASET, ITEMS } from "../data";
import { Layers, type DocSpec } from "../parts/layers";

// 격자 행 1~8 = 품목 8개. 가용이 바뀌는 품목만 떠오른다(유연제는 그대로)
const changedRows = ITEMS.map((it, k) => (it.nov[0] !== it.dec[0] ? k + 1 : -1)).filter((r) => r > 0);
const heldRow = ITEMS.findIndex((it) => it.nov[1] !== it.dec[1]) + 1; // 보류가 바뀌는 품목

export const DOCS: DocSpec[] = [
  // 월 보고서의 재고 대조 시트: 「창고(박스)」 열 하나가 재고 현황을 쓴다
  { name: "월 보고서", x: 28, y: 30, rng: [1, 8, 3, 3], ch: changedRows.map((r) => [r, 3] as [number, number]) },
  // 창고 재고 보고: 가용 · 보류 두 열
  {
    name: "창고 재고 보고", x: 236, y: 30, rng: [1, 8, 2, 3],
    ch: [...changedRows.map((r) => [r, 2] as [number, number]), [heldRow, 3] as [number, number]].sort((a, b) => a[0] - b[0] || a[1] - b[1]),
  },
];

/** 떠오르는 차례: 같은 행은 두 문서가 함께(한 가지 움직임), 행마다 칸 차례 */
export function tileOrder(doc: number, i: number) {
  return DOCS[doc].ch[i][0] - 1;
}

/** z: 배율. 가운데(960)에 두고, 위는 175(자막 칸 아래). 버전 줄까지 보이는 04 는 아래가 길어 2.4 */
export function makeLayers(root: HTMLElement, z = 2.6) {
  const ly = new Layers(DOCS, DATASET);
  root.appendChild(ly.el);
  ly.at(960 - 320 * z, 175, z);
  return ly;
}
