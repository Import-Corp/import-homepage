// 체험이 끝나기 전에는 아래로 내려가지 않게 잡는다. 한 번 끝나면 새로고침 전까지 다시 잡지 않는다
let finished = false;

export function holdScroll(host, signal) {
  const frame = host.querySelector(".w2-frame");
  const pill = host.querySelector(".c4-hold");
  const root = document.documentElement;
  const folded = () => root.classList.contains("tour-hold");
  const atEnd = () => scrollY + innerHeight >= root.scrollHeight - 2;
  const limit = () =>
    Math.max(0, frame.getBoundingClientRect().bottom + scrollY - innerHeight + 24);
  if (finished || scrollY > limit() + 1) {
    finished = true;
    return () => {};
  }

  const control = new AbortController();
  const on = (type, listener) =>
    addEventListener(type, listener, { signal: control.signal, passive: false });
  let timer = 0;
  const hide = () => {
    if (pill.matches(":hover, :focus-within")) timer = setTimeout(hide, 1000);
    else pill.hidden = true;
  };
  const tell = () => {
    pill.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(hide, 4000);
  };
  const release = () => {
    if (control.signal.aborted) return;
    finished = true;
    control.abort();
    clearTimeout(timer);
    root.classList.remove("tour-hold");
    pill.hidden = true;
  };
  signal.addEventListener("abort", () => {
    control.abort();
    clearTimeout(timer);
    root.classList.remove("tour-hold");
  });

  const free = () => root.classList.contains("menu-open");
  const stop = (event) => {
    if (free() || scrollY < limit() - 1) return;
    if (event.cancelable) event.preventDefault();
    tell();
  };

  on("wheel", (event) => {
    if (!event.ctrlKey && event.deltaY > 0 && event.deltaY > Math.abs(event.deltaX)) stop(event);
  });
  // 손가락 스크롤을 되돌리면 관성과 부딪혀 화면이 떨린다. 아래 내용을 접어 페이지가 여기서 끝나게 한다
  on("touchstart", () => {
    if (!free()) root.classList.add("tour-hold");
  });
  on("touchmove", () => {
    if (folded() && atEnd()) tell();
  });
  on("keydown", (event) => {
    const space = event.key === " " && !event.shiftKey && !event.target.closest("button, a");
    if (space || ["ArrowDown", "PageDown", "End"].includes(event.key)) stop(event);
  });
  on("scroll", () => {
    if (folded() && !atEnd()) pill.hidden = true;
    const max = limit();
    if (free() || folded() || scrollY <= max + 1) return;
    // 막기 전에 이미 밀고 있던 손가락은 되돌리지 않고 놓아준다
    if (matchMedia("(pointer: coarse)").matches) return release();
    scrollTo({ top: max, behavior: "instant" });
    tell();
  });
  // 키보드로 아래 내용에 가면 막지 않는다
  on("focusin", (event) => {
    const below = host.compareDocumentPosition(event.target) & Node.DOCUMENT_POSITION_FOLLOWING;
    if (below && !host.contains(event.target)) release();
  });
  pill.querySelector("button").addEventListener(
    "click",
    () => {
      release();
      const next = host.closest("section").nextElementSibling;
      next?.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    },
    { signal: control.signal },
  );
  return release;
}
