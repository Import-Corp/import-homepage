import { mapMarkup } from "./markup";
import { IDLE, S, SAY, STEP, TALK, KIND, C, at0 } from "./model";
export function mountTour(host) {
  host.querySelector(".m4").innerHTML = mapMarkup;
  var control = new AbortController(),
    signal = control.signal,
    BASE = "/tour/",
    calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
    phone = matchMedia("(max-width: 720px)");
  var on = function (target, type, listener, options) {
    target.addEventListener(type, listener, Object.assign({ signal: signal }, options));
  };
  var COL = [46, 285.3, 405.3, 525.3, 645.3, 765.3, 886],
    ROW = 242,
    RH = 28,
    BAND = 58.67;
  var waitOf = function () {
    var s = S[st];
    return s.run ? s.wait : IDLE + (s.hot ? (slim && s.look) || 0 : 0.3);
  };
  var stepOf = function (s) {
    return STEP.findIndex(function (x) {
      return x[1].indexOf(s) >= 0;
    });
  };
  var box = function (r) {
    return "left:" + r[0] + "px;top:" + r[1] + "px;width:" + r[2] + "px;height:" + r[3] + "px;";
  };
  var $ = function (s) {
      return host.querySelector(s);
    },
    $$ = function (s) {
      return [].slice.call(host.querySelectorAll(s));
    };
  var view = $(".c4-view"),
    stage = $(".c4-stage"),
    g = $("canvas").getContext("2d"),
    dim = $(".c4-dim"),
    hot = $(".c4-hot"),
    hint = $(".c4-hint"),
    mid = $(".c4-mid"),
    askBtn = $(".c4-ask"),
    lens = $(".c4-lens"),
    hand = $(".c4-cur"),
    ring = $(".c4-ring"),
    b = $(".m-btn"),
    say = $(".w2-say"),
    steps = $$(".w2-steps button"),
    cta = $(".c4-cta"),
    all = $(".c4-all");
  var m = $(".m4"),
    svg = $(".m4 svg"),
    grp = $$(".m4 .grp"),
    tag = $$(".m4 .gt"),
    set = $$(".m4 .set"),
    card = $$(".m4 .card"),
    one = $(".m4 .one");
  var pic = {},
    st = "",
    t = 0,
    paused = false,
    touched = false,
    K = 1,
    slim = false,
    W = 1280,
    H = 696,
    from = [1100, 600],
    ringAt = -9,
    clock = 0,
    drawn = "",
    focusNext = false,
    opened = 0,
    looked = 0,
    goAt = -9,
    led = false,
    aim = null,
    away = false,
    cur = -2,
    release = function () {};
  var p = function (a, d) {
      return calm ? 1 : Math.max(0, Math.min(1, (t - a) / d));
    },
    io = function (k) {
      return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    },
    mix = function (a, z, k) {
      return a + (z - a) * k;
    };
  function image(n) {
    if (drawn === n || !pic[n] || !pic[n].naturalWidth) return;
    drawn = n;
    g.globalAlpha = 1;
    g.drawImage(pic[n], 0, 0, 1920, 1044);
  }
  function table(base, k) {
    var id = base + k;
    if (id === drawn || !pic[base] || !pic[base].naturalWidth) return;
    g.globalAlpha = 1;
    g.drawImage(pic[base], 0, 0, 1920, 1044);
    drawn = id;
    if (k <= 0) return;
    for (var r = 0; r < 9; r++)
      for (var c = r === 8 ? 2 : 0; c < 6; c++) {
        var a = Math.min(1, (k * 1.25 - (r + c) / 13) * 5);
        if (a <= 0) continue;
        var x = COL[c] * 1.5,
          y = (ROW + r * RH) * 1.5,
          w = (COL[c + 1] - COL[c]) * 1.5,
          h = RH * 1.5;
        g.globalAlpha = a;
        g.drawImage(pic.full, x, y + BAND * 1.5, w, h, x, y, w, h);
        if (a < 1) {
          g.globalAlpha = (1 - a) * 0.55;
          g.fillStyle = "#34c672";
          g.fillRect(x, y, w, h);
        }
      }
    g.globalAlpha = 1;
  }
  function draw() {
    if (st === "q") table("blank", 0);
    else if (st === "show") table("blank", p(0.3, 1));
    else if (st === "line") table("blank", 1);
    else if (st === "back") table("blank", 1 - p(0, 1));
    else if (st === "ask") table("blank", 0);
    else if (st === "full") {
      if (p(0, 0.8) < 1) table("ghost", p(0, 0.8));
      else image("full");
    } else if (st === "later") image("full");
    else if (st === "done") image(t < 1.6 ? "done" : "done2");
    else if (st === "deep" || st === "map") image("done2");
    else image(S[st].pic);
    var h = S[st].hot,
      k = h && !touched && !calm ? Math.max(0, Math.min(1, (t - waitOf() + 1) / 0.8)) : 0,
      z = io(k),
      to = h ? [h[0] + h[2] * 0.6, h[1] + h[3] * 0.6] : from,
      x = mix(from[0], to[0], z),
      y = mix(from[1], to[1], z),
      q = clock - ringAt,
      big = slim ? 1.7 : 1;
    hand.style.opacity = !touched && !calm && h ? 1 : 0;
    hand.style.transform = "translate(" + (x - 6) + "px," + (y - 3) + "px) scale(" + big + ")";
    ring.style.opacity = !calm && q < 0.45 ? 1 - q / 0.45 : 0;
    ring.style.transform =
      "translate(" + from[0] + "px," + from[1] + "px) scale(" + (0.5 + q * 1.6) * big + ")";
    STEP.forEach(function (s, i) {
      var n = s[1].indexOf(st),
        me = stepOf(st);
      steps[i].firstChild.style.transform =
        "scaleX(" + (i < me ? 1 : n < 0 ? 0 : st === "map" ? 1 : (n + 1) / (s[1].length + 1)) + ")";
    });
    if (st === "map") tour();
    if (slim && S[st].look && hot.hidden && t >= S[st].look) {
      place();
      see();
    }
  }
  function slots() {
    if (slim) {
      var w = (W - 32) / 3,
        h = (H - 50) / 6;
      return {
        g: [0, 1, 2]
          .map(function (k) {
            return [8 + k * (w + 8), 34, w, H - 42];
          })
          .concat([[0, 0, 0, 0]]),
        card: function (k, j) {
          return k === 3 || j > 5 ? null : [12 + k * (w + 8), 38 + j * h, w - 8, h - 4];
        },
      };
    }
    var G = [
      [40, 76, 452, 240, 2, 205, 44, 10],
      [520, 76, 720, 240, 4, 164, 62, 11],
      [40, 400, 720, 167, 4, 164, 62, 11],
      [788, 400, 452, 167, 1, 420, 38, 10],
    ];
    return {
      g: G,
      card: function (k, j) {
        var q = G[k];
        return [
          q[0] + 16 + (j % q[4]) * (q[5] + 10),
          q[1] + 16 + Math.floor(j / q[4]) * (q[6] + q[7]),
          q[5],
          q[6],
        ];
      },
    };
  }
  function put(e, r, o, d) {
    e.style.transitionDelay = (calm ? 0 : d || 0) + "s";
    if (r) {
      e.style.left = r[0] + "px";
      e.style.top = r[1] + "px";
      e.style.width = r[2] + "px";
      e.style.height = r[3] + "px";
    }
    e.style.opacity = o;
    e.style.visibility = o ? "visible" : "hidden";
  }
  function setAt(i) {
    return slim
      ? [12 + (i % 2) * ((W - 32) / 2 + 8), 70 + Math.floor(i / 2) * 104, (W - 32) / 2, 92]
      : [108 + i * 272, 270, 248, 140];
  }
  function closed() {
    cur = -2;
    svg.innerHTML = "";
    all.hidden = true;
    m.classList.remove("move");
    put(one, null, 0);
    set.forEach(function (e, i) {
      put(e, setAt(i), 1);
    });
    grp.concat(tag).forEach(function (e) {
      put(e, null, 0);
    });
    card.forEach(function (e, i) {
      var r = setAt([0, 1, 3, 0][C[i].k]);
      put(e, [r[0] + r[2] / 2 - 60, r[1] + r[3] / 2 - 20, 120, 40], 0);
      e.classList.remove("near");
    });
    void m.offsetWidth;
    m.classList.add("move");
  }
  function whole(first) {
    cur = -1;
    var L = slots();
    svg.innerHTML = "";
    put(one, null, 0);
    all.hidden = true;
    set.forEach(function (e) {
      put(e, null, 0, first ? 0.25 : 0);
    });
    L.g.forEach(function (r, k) {
      var o = r[2] ? 1 : 0;
      put(grp[k], r, o, first ? 0.7 : 0.15);
      put(tag[k], null, o, first ? 0.7 : 0.15);
      tag[k].style.left = r[0] + "px";
      tag[k].style.top = r[1] - (slim ? 26 : 36) + "px";
    });
    card.forEach(function (e, i) {
      var k = C[i].k,
        r = L.card(k, i - at0[k]);
      e.classList.remove("near");
      put(e, r, r ? 1 : 0, first ? (i - at0[k]) * 0.05 : 0);
    });
  }
  function look(i) {
    cur = i;
    looked++;
    var c = C[i],
      near = c.to.slice().sort(function (a, z) {
        return C[a].k - C[z].k || a - z;
      });
    if (slim) near = near.slice(0, 6);
    set.concat(grp, tag).forEach(function (e) {
      put(e, null, 0);
    });
    one.className = "one k" + c.k;
    one.innerHTML =
      "<em>" +
      KIND[c.k] +
      "</em><b>" +
      c.n +
      "</b><dl>" +
      c.facts
        .map(function (f) {
          return "<div><dt>" + f[0] + "</dt><dd>" + f[1] + "</dd></div>";
        })
        .join("") +
      "</dl><p>데이터셋" +
      c.set
        .map(function (s) {
          return "<span>" + s + "</span>";
        })
        .join("") +
      "</p>";
    var two = slim || near.length > 6,
      rows = Math.ceil(near.length / (two ? 2 : 1)),
      h = slim ? 44 : 62,
      gap = slim ? 6 : 14,
      x0 = slim ? 8 : 716,
      w = slim ? (W - 22) / 2 : two ? 247 : 420,
      y0 = slim ? 176 : (696 - rows * (h + gap) + gap) / 2,
      spot = {};
    near.forEach(function (n, j) {
      spot[n] = [
        x0 + (two ? (j % 2) * (w + gap) : 0),
        y0 + (two ? Math.floor(j / 2) : j) * (h + gap),
        w,
        h,
      ];
    });
    var tall = c.facts.length > 1 ? 340 : 220,
      me = card[i],
      r = ["left", "top", "width", "height"].map(function (q) {
        return parseFloat(me.style[q]);
      });
    m.classList.remove("move");
    put(one, r, 0.01);
    void m.offsetWidth;
    m.classList.add("move");
    put(one, slim ? [8, 54, W - 16, 112] : [56, 348 - tall / 2, 500, tall], 1);
    card.forEach(function (e, n) {
      var q = spot[n];
      e.classList.toggle("near", !!q);
      put(e, q || null, q ? 1 : 0);
    });
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.innerHTML = slim
      ? ""
      : near
          .filter(function (n, j) {
            return !two || j % 2 === 0;
          })
          .map(function (n) {
            var y = spot[n][1] + h / 2;
            return '<path pathLength="1" d="M556 348C636 348 636 ' + y + " 716 " + y + '"/>';
          })
          .join("");
    all.hidden = false;
    say.textContent =
      c.set.length > 1
        ? "데이터셋 " + c.set.length + "개의 내용이 한 장에 모였습니다"
        : touched
          ? looked < 4
            ? "이어진 것도 눌러 보세요"
            : "우리 회사 자료라면 어떤 모습일까요?"
          : SAY[5];
    if (looked > 1) cta.hidden = false;
  }
  function tour() {
    if (opened === 0 && p(1.5, 0.01) >= 1) {
      opened = 1;
      release();
      whole(true);
      if (touched || calm) {
        say.textContent = "아무거나 눌러 보세요";
        cta.hidden = false;
      }
    }
    if (!touched && !calm && !paused) {
      if (opened === 1 && t > 5.6) {
        opened = 2;
        look(5);
      } else if (opened === 2 && t > 9.6) {
        opened = 3;
        look(at0[1] + 4);
      } else if (opened === 3 && t > 13.6) {
        opened = 4;
        whole();
        say.textContent = "이제 직접 눌러 보세요";
        b.style.visibility = "hidden";
      }
    }
    card[5].classList.toggle("hot", opened === 1 && !touched && !calm && t > 4.8);
    card[at0[1] + 4].classList.toggle("hot", opened === 2 && !touched && t > 8.8);
  }
  function move() {
    var home = slim ? host : $(".c4-over"),
      row = $(".w2-steps");
    if (cta.parentNode !== home) home.appendChild(cta);
    if (slim) host.insertBefore(row, $(".w2-frame"));
    else $(".w2-top").insertBefore(row, b);
  }
  function size() {
    if (signal.aborted) return;
    var wide = document.documentElement.clientWidth - 32,
      was = slim,
      i = cur;
    slim = phone.matches;
    move();
    var top = $(".w2-frame").getBoundingClientRect().top + scrollY;
    host.style.setProperty(
      "--w",
      Math.round(Math.min(1296, wide, Math.max(960, ((innerHeight - top - 24) * 1296) / 712))) +
        "px",
    );
    K = (view.clientWidth * (slim ? 1.9 : 1)) / 1280;
    view.style.height = 696 * K + "px";
    W = slim ? view.clientWidth : 1280;
    H = slim ? 696 * K : 696;
    m.classList.toggle("slim", slim);
    tag.forEach(function (e, k) {
      var n = C.filter(function (c) {
        return c.k === k;
      }).length;
      e.children[1].textContent = slim ? Math.min(6, n) : n;
    });
    m.style.width = W + "px";
    m.style.height = H + "px";
    m.style.transform = slim ? "" : "scale(" + K + ")";
    if (i === -1) whole();
    else if (i === -2) closed();
    else if (slim || was) {
      looked--;
      whole();
      look(i);
    }
    place();
  }
  function place() {
    var s = S[st],
      early = slim && !calm && s.look && t < s.look,
      x = slim ? (early ? 0 : s.pan || 0) * (1280 * K - view.clientWidth) : 0,
      h = s.hot;
    if (s.lens) {
      var z = (slim ? 1.75 : 2.1) * K,
        r = slim ? [(view.clientWidth - 280 * z) / 2, 404 * K] : [36 * K, 262 * K];
      lens.style.cssText =
        box([r[0], r[1], 280 * z, 162 * z]) +
        "opacity:1;background:url(" +
        BASE +
        s.pic +
        ".webp) " +
        -925 * z +
        "px " +
        -112 * z +
        "px/" +
        1280 * z +
        "px " +
        696 * z +
        "px;";
    } else lens.style.opacity = 0;
    stage.style.transform = "translateX(" + -x + "px) scale(" + K + ")";
    hot.hidden = hint.hidden = !h || !!early;
    if (!h || early) return;
    var w = Math.max(44, h[2] * K + 12),
      ht = Math.max(slim ? 44 : 0, h[3] * K + 12),
      cx = Math.min(view.clientWidth - w / 2 - 2, (h[0] + h[2] / 2) * K - x),
      cy = (h[1] + h[3] / 2) * K;
    hot.style.cssText = box([cx - w / 2, cy - ht / 2, w, ht]);
    hint.textContent = s.hint;
    hint.style.maxWidth = view.clientWidth - 16 + "px";
    hint.style.left = 0;
    var hw = hint.offsetWidth,
      hx = Math.max(8, Math.min(view.clientWidth - hw - 8, cx - hw / 2)),
      up = cy + ht / 2 + 14 + hint.offsetHeight > view.clientHeight - 4;
    hint.style.left = hx + "px";
    hint.style.top = (up ? cy - ht / 2 - 14 - hint.offsetHeight : cy + ht / 2 + 14) + "px";
    hint.classList.toggle("c4-up", up);
    hint.style.setProperty("--tip", cx - hx + "px");
    if (s.up) {
      hint.style.top = cy - ht / 2 - 14 - hint.offsetHeight + "px";
      hint.classList.add("c4-up");
    }
    hint.classList.toggle("c4-free", !!(slim && s.free));
    if (slim && s.free) hint.style.top = "8px";
    var side = s.side && !slim;
    hint.classList.toggle("c4-side", !!side);
    if (side) {
      hint.classList.remove("c4-up");
      hint.style.left = cx + w / 2 + 14 + "px";
      hint.style.top = cy - hint.offsetHeight / 2 + "px";
    }
  }
  function see() {
    if (!led) return;
    var e = !hot.hidden
        ? [hot, hint]
        : mid.classList.contains("on")
          ? [mid.lastElementChild.hidden === false ? mid.lastElementChild : askBtn]
          : [],
      f = $(".w2-frame").getBoundingClientRect();
    if (!e.length || f.bottom < 80 || f.top > innerHeight) return;
    var low = Math.max.apply(
        0,
        e.map(function (x) {
          return x.getBoundingClientRect().bottom;
        }),
      ),
      high = Math.min.apply(
        0,
        e.map(function (x) {
          return x.getBoundingClientRect().top;
        }),
      );
    if (low < innerHeight - 8 && high > 76) return;
    scrollBy({
      top:
        high <= 76
          ? f.top - 84
          : Math.max(low - innerHeight + 12, Math.min(f.bottom - innerHeight + 12, f.top - 84)),
      behavior: calm ? "auto" : "smooth",
    });
  }
  function face() {
    b.innerHTML =
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      (paused
        ? '<path d="M7 4.5v15l12-7.5z"/>'
        : '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>') +
      "</svg>";
    b.setAttribute("aria-label", paused ? "재생하기" : "멈추기");
  }
  function go(s) {
    if (calm && (s === "q" || s === "back")) s = "ask";
    loadAhead(s);
    var d = S[s],
      k = TALK[s],
      was = st;
    st = s;
    // 방문 통계가 어느 장면까지 봤는지 알 수 있게 알린다
    window.dispatchEvent(new CustomEvent("prism-tour", { detail: s }));
    t = 0;
    if (!S[was] || !S[was].hot) from = [1100, 600];
    stage.classList.toggle("slide", !!was && s !== "q");
    say.textContent = SAY[d.say];
    b.style.visibility = calm || (touched && s === "map") ? "hidden" : "";
    steps.forEach(function (e, i) {
      if (i === stepOf(s)) e.setAttribute("aria-current", "step");
      else e.removeAttribute("aria-current");
    });
    mid.classList.toggle("on", !!k);
    dim.style.opacity = !k ? 0 : s === "ask" && !calm ? 0.62 : 1;
    if (k) {
      mid.firstChild.innerHTML = s === "ask" && calm ? TALK.q[0] : k[0];
      askBtn.textContent = s === "ask" && calm ? "옮겨 적지 않는 방법 보기" : k[1] || "";
      askBtn.hidden = !k[1];
      mid.firstChild.hidden = !mid.firstChild.innerHTML;
    }
    hot.hidden = hint.hidden = !d.hot;
    if (d.hot) hot.setAttribute("aria-label", d.name);
    all.hidden = true;
    cta.hidden = true;
    if (s === "map") {
      opened = 0;
      looked = 0;
      closed();
    } else cur = -2;
    m.classList.toggle("on", s === "map");
    place();
    see();
  }
  function act(e) {
    var d = S[st],
      h = d.hot;
    if (!d.next || (e && (d.run || clock - goAt < 0.4))) return;
    if (e || !d.run) goAt = clock;
    if (!e && (document.activeElement === hot || document.activeElement === askBtn))
      focusNext = true;
    if (e) {
      led = true;
      touched = true;
      paused = false;
      face();
      focusNext = e.type === "click" && e.detail === 0;
    }
    if (h) {
      from = [h[0] + h[2] * 0.6, h[1] + h[3] * 0.6];
      ringAt = clock;
    }
    go(d.next);
  }
  var was = 0;
  function tick(ms) {
    if (signal.aborted) return;
    var d = Math.min(0.1, (ms - was) / 1000 || 0);
    was = ms;
    clock += d;
    var now = S[st].pic && pic[S[st].pic];
    if (!paused && !away && (!now || now.complete)) t += d;
    var s = S[st];
    if (!paused && s.next && t > waitOf() && (s.run || !calm)) act();
    draw();
    if (focusNext) {
      var to = !hot.hidden
          ? hot
          : mid.classList.contains("on") && !askBtn.hidden
            ? askBtn
            : st === "map" && opened
              ? aim || card[5]
              : null,
        on = document.activeElement;
      if (on && on !== document.body && !host.contains(on)) {
        focusNext = false;
        to = null;
      }
      if (to) {
        to.focus({ preventScroll: true });
        if (document.activeElement === to) focusNext = false;
      }
    }
    requestAnimationFrame(tick);
  }
  on(askBtn, "click", act);
  on(hot, "click", act);
  on(hot, "contextmenu", function (e) {
    if (st === "cell") {
      e.preventDefault();
      act(e);
    }
  });
  on(b, "click", function () {
    paused = !paused;
    face();
  });
  steps.forEach(function (e, i) {
    on(e, "click", function () {
      touched = true;
      paused = false;
      focusNext = false;
      face();
      go(i === 4 ? "map" : STEP[i][1][0]);
    });
  });
  function mine() {
    touched = true;
    paused = false;
    focusNext = false;
    b.style.visibility = "hidden";
    cta.hidden = false;
  }
  card.forEach(function (e, i) {
    on(e, "click", function (v) {
      mine();
      look(i);
      aim = card.filter(function (x) {
        return x.classList.contains("near");
      })[0];
      focusNext = v.detail === 0;
    });
  });
  on(all, "click", function (v) {
    var i = cur;
    mine();
    whole();
    say.textContent = "아무거나 눌러 보세요";
    aim = card[i];
    focusNext = v.detail === 0 && i >= 0;
  });
  on(cta.firstChild, "click", function (v) {
    aim = null;
    focusNext = v.detail === 0;
    touched = false;
    paused = false;
    face();
    go("q");
  });
  ["wheel", "touchmove"].forEach(function (n) {
    on(
      window,
      n,
      function () {
        led = false;
      },
      { passive: true },
    );
  });
  var seen = new IntersectionObserver(function (l) {
    away = !l[l.length - 1].isIntersecting;
  });
  seen.observe(view);
  function load(n) {
    if (pic[n]) return pic[n].ready;
    const i = new Image();
    i.src = BASE + n + ".webp";
    pic[n] = i;
    i.ready = i.decode().catch(() => {});
    return i.ready;
  }
  function loadAhead(s) {
    for (let i = 0; s && i < 4; i++, s = S[s].next) {
      if (s === "done") load("done");
      if (s === "done" || s === "deep" || s === "map") load("done2");
      if (S[s].pic) load(S[s].pic);
    }
  }
  face();
  st = "show";
  size();
  on(window, "resize", size);
  if (document.fonts) document.fonts.ready.then(size);
  Promise.all(["blank", "full"].map(load)).then(function () {
    if (signal.aborted) return;
    st = "";
    go("q");
    requestAnimationFrame(tick);
  });
  return function () {
    control.abort();
    seen.disconnect();
  };
}
