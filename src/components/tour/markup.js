import { C, FROM, KIND, SAY, STEP, TALK } from "./model";
export const tourMarkup =
  '<div class="w2-top"><p class="w2-say" role="status">' +
  SAY[0] +
  '</p><div class="w2-steps" role="group" aria-label="체험 순서">' +
  STEP.map(function (s, i) {
    return (
      '<button type="button"><i></i><em>' + (i + 1) + "</em><span>" + s[0] + "</span></button>"
    );
  }).join("") +
  '</div><button class="m-btn" type="button" aria-label="멈추기"></button></div>' +
  '<div class="w2-frame"><div class="w2-view c4-view" role="group" aria-label="데이터셋으로 표를 채우고 회사 지도를 열어 보는 체험"><div class="c4-stage"><canvas width="1920" height="1044" role="img" aria-label="펀드 현황 표가 있는 제품 화면"></canvas>' +
  '<div class="c4-ring"></div><svg class="c4-cur" width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2.5v17l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5h6.3z" fill="#1d2433" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg></div>' +
  '<div class="m4"></div>' +
  '<div class="c4-over"><div class="c4-dim" style="opacity:1"></div><button class="c4-hot" type="button" hidden></button><div class="c4-lens" aria-hidden="true"></div><div class="c4-hint" hidden></div><div class="c4-mid on"><p>' +
  TALK.q[0] +
  '</p><button class="c4-ask" type="button" hidden></button></div><button class="c4-all" type="button" hidden>전체 보기</button></div></div></div>' +
  '<p class="c4-foot">실제 제품 화면 체험. 지도는 예시, 값은 지어낸 것</p><div class="c4-cta" hidden><button type="button">처음부터</button><a class="btn btn-main" href="' +
  '/contact">우리 회사 자료로 상담</a></div>' +
  '<div class="c4-hold" role="status" hidden><span>체험이 끝나면 아래로 내려갑니다</span><button type="button">건너뛰기</button></div>';

export const mapMarkup =
  '<svg aria-hidden="true"></svg>' +
  KIND.map(function (n, k) {
    return (
      '<div class="grp k' +
      k +
      '"></div><div class="gt k' +
      k +
      '"><b>' +
      n +
      "</b><span>" +
      C.filter(function (c) {
        return c.k === k;
      }).length +
      "</span><i>" +
      FROM[k] +
      "</i></div>"
    );
  }).join("") +
  [
    ["ERP", "펀드 8"],
    ["투자 실적", "투자기업 12"],
    ["투자기업 재무", "투자기업 12"],
    ["운용 인력", "사람 8"],
  ]
    .map(function (s) {
      return (
        '<div class="set"><small>데이터셋</small><b>' + s[0] + "</b><span>" + s[1] + "</span></div>"
      );
    })
    .join("") +
  C.map(function (c) {
    return (
      '<button type="button" class="card k' +
      c.k +
      '"><span class="nm">' +
      c.n +
      "<i" +
      (c.sub ? ">" + c.sub : ' class="kd">' + KIND[c.k]) +
      "</i>" +
      "</span></button>"
    );
  }).join("") +
  '<div class="one" role="status"></div>';
