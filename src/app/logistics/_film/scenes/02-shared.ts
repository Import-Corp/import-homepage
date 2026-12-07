// 02 데이터셋 하나를 여러 문서가: 먹지(재고 현황) 위에 문서 둘이 놓이고, 채운 범위마다 곧은 선이 같은 띠에 닿는다.
import type { Scene } from "../core/scene";
import { Timeline } from "../core/timeline";
import { NOV } from "../data";
import type { Layers } from "../parts/layers";
import { SHARED } from "../script";
import { makeLayers } from "./_layer";

const tl = new Timeline()
  .cap(SHARED.many)
  .act("carbon", 0.6)
  .act("docA", 0.9)
  .act("docB", 0.9)
  .wait(0.3)
  .act("pinA", 0.5)
  .act("pinB", 0.5)
  .act("band", 0.5)
  .wait(0.8)
  .end(0.4);

let ly: Layers;

export const shared: Scene = {
  id: "02",
  name: "여러 문서가 한 데이터셋",
  tl,
  mount(root) { ly = makeLayers(root); },
  render(t) {
    ly.render({
      carbon: tl.p("carbon", t),
      docs: [tl.p("docA", t), tl.p("docB", t)],
      pins: [tl.p("pinA", t), tl.p("pinB", t)],
      band: 0.4 + 0.6 * tl.p("band", t),
      day: NOV,
    });
  },
};
