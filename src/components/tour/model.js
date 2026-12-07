import { funds, people, firms } from "./data";
var IDLE = 5;
var S = {
  q: { say: 0, next: "show", wait: 3, run: 1 },
  show: { say: 0, next: "line", wait: 2.4, run: 1 },
  line: { say: 0, next: "back", wait: 2.8, run: 1 },
  back: { say: 0, next: "ask", wait: 1.1, run: 1 },
  ask: { say: 0, next: "sets" },
  sets: {
    say: 1,
    pic: "sets",
    hot: [445, 297, 389, 155],
    hint: "이 표의 원본입니다. 눌러 보세요",
    name: "ERP 데이터셋 열기",
    pan: 0.5,
    next: "erp",
  },
  erp: {
    say: 1,
    pic: "erp",
    hot: [1224, 149, 28, 28],
    hint: "ERP에서 받은 원본입니다. 닫고 채워 봅니다",
    name: "데이터셋 창 닫기",
    pan: 1,
    look: 2,
    next: "pick",
  },
  pick: {
    say: 2,
    pic: "pick",
    hot: [267, 91, 168, 32],
    hint: "이제 데이터셋으로 채웁니다",
    name: "데이터셋으로 채우기",
    pan: 0,
    next: "ghost",
  },
  ghost: {
    say: 2,
    pic: "ghost",
    hot: [758, 512, 121, 32],
    hint: "원이 억원으로 바뀌어 왔습니다. 채우세요",
    name: "48셀 채우기",
    free: 1,
    pan: 0.5,
    next: "full",
  },
  full: { say: 2, pan: 0.2, next: "later", wait: 2.6, run: 1 },
  later: { say: 3, next: "news" },
  news: {
    say: 3,
    pic: "news",
    hot: [948, 136, 150, 32],
    hint: "바뀔 칸 16개를 먼저 봅니다",
    name: "새 기준일로 보기",
    pan: 0.9,
    next: "diff",
  },
  diff: {
    say: 3,
    pic: "diff",
    hot: [489, 588, 89, 32],
    hint: "파란 값만 바뀝니다. 확인하고 누르세요",
    name: "바꾸기",
    side: 1,
    free: 1,
    pan: 0.35,
    next: "done",
  },
  done: { say: 3, pan: 0.35, next: "who", wait: 3, run: 1 },
  who: { say: 4, next: "cell" },
  cell: {
    say: 4,
    pic: "cell",
    hot: [643, 440, 122, 30],
    hint: "이 숫자를 눌러 보세요",
    name: "투자잔액 1,450의 정보 보기",
    pan: 0.3,
    next: "info",
  },
  info: {
    say: 4,
    pic: "info",
    lens: 1,
    hot: [925, 338, 287, 32],
    up: 1,
    hint: "출처를 봤으니 확인을 남깁니다",
    name: "고른 1셀 확인",
    pan: 0.9,
    next: "ok",
  },
  ok: { say: 6, pic: "ok", lens: 1, pan: 0.9, next: "deep", wait: 4.5, run: 1 },
  deep: { say: 5, next: "map" },
  map: { say: 5 },
};
var SAY = [
  "보고서 표 한 장에서 시작합니다",
  "회사 자료는 데이터셋으로 모입니다",
  "골라서 쓰던 양식에 넣습니다",
  "새 자료가 오면 바뀔 칸을 짚습니다",
  "숫자마다 출처와 뜻이 붙어 있습니다",
  "데이터셋이 모여 회사 지도가 됩니다",
  "누가 언제 확인했는지도 남습니다",
];
var STEP = [
  ["데이터셋", ["sets", "erp"]],
  ["표 채우기", ["pick", "ghost", "full"]],
  ["새 기준일", ["later", "news", "diff", "done"]],
  ["값의 출처", ["who", "cell", "info", "ok"]],
  ["회사 지도", ["deep", "map"]],
];
var TALK = {
  q: ["이 표, 옮겨 적는 데 <br><b>얼마나 걸리세요?</b>"],
  line: ["여기서는 <br><b>옮겨 적지 않습니다</b>"],
  who: ["누가 이 숫자를 물으면 <br><b>바로 답할 수</b> 있나요?", "숫자에 물어보기"],
  ask: ["", "어떻게 했을까요?"],
  later: ["석 달 뒤, <br><b>새 자료</b>가 들어왔습니다", "이 표는 어떻게 될까요?"],
  deep: ["이 표는 <br>회사 자료의 <b>한 조각</b>입니다", "전체를 열어 볼까요?"],
};
var D = { funds, people, firms },
  KIND = ["펀드", "투자기업", "사람", "문서"],
  FROM = ["ERP", "투자 실적, 재무", "운용 인력", "채운 문서"],
  C = [],
  at0 = [0];
var won = function (n) {
  return n.toLocaleString("ko-KR") + "<i>억원</i>";
};
D.funds.forEach(function (f) {
  C.push({
    k: 0,
    n: f[0],
    set: ["ERP 2026-09-30"],
    facts: [
      ["약정금액", won(f[2])],
      ["납입금액", won(f[3])],
      ["투자잔액", won(f[4])],
    ],
    to: [],
  });
});
at0[1] = C.length;
D.firms.forEach(function (f) {
  C.push({
    k: 1,
    n: f[0],
    set: ["투자 실적", "투자기업 재무"],
    facts: [
      ["투자금액", won(f[3])],
      ["매출액", won(f[4])],
      ["투자일", f[2]],
    ],
    to: [f[1]],
  });
});
at0[2] = C.length;
D.people.forEach(function (f) {
  C.push({
    k: 2,
    n: f[0],
    sub: f[1],
    set: ["운용 인력", "ERP"],
    facts: [
      ["직위", f[1]],
      ["입사일", f[2]],
      ["담당 펀드 약정", won(D.funds[f[3]][2])],
    ],
    to: [f[3]],
  });
});
at0[3] = C.length;
[
  ["2026 출자사업 제안서", "ERP"],
  ["3분기 운용 보고", "ERP"],
  ["투자기업 현황", "투자 실적"],
].forEach(function (f) {
  C.push({ k: 3, n: f[0], set: [f[1]], facts: [["채운 데이터셋", f[1]]], to: [] });
});
var join = function (a, z) {
    C[a].to.push(z);
    C[z].to.push(a);
  },
  P = at0[3];
D.firms.forEach(function (f, i) {
  C[f[1]].to.push(at0[1] + i);
  join(P + 2, at0[1] + i);
});
D.people.forEach(function (f, i) {
  C[f[3]].to.push(at0[2] + i);
  D.firms.forEach(function (c, j) {
    if (c[1] === f[3]) join(at0[2] + i, at0[1] + j);
  });
});
D.funds.forEach(function (f, i) {
  join(i, P);
  join(i, P + 1);
});

export { IDLE, S, SAY, STEP, TALK, D, KIND, FROM, C, at0, P };
