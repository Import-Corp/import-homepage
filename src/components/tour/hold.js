// 체험이 끝나기 전에는 아래로 내려가지 않게 잡는다. 한 번 끝나면 새로고침 전까지 다시 잡지 않는다
let finished = false;

export function holdScroll(host, signal) {
  const frame = host.querySelector(".w2-frame");
  const pill = host.querySelector(".c4-hold");
  const phone = matchMedia("(max-width: 720px)");
  // 폰은 안내가 체험 단추를 가리지 않게 자리를 더 둔다
  const limit = () =>
    Math.max(
      0,
      frame.getBoundingClientRect().bottom + scrollY - innerHeight + (phone.matches ? 84 : 24),
    );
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
    pill.hidden = true;
  };
  signal.addEventListener("abort", () => {
    control.abort();
    clearTimeout(timer);
  });

  const free = () => document.documentElement.classList.contains("menu-open");
  const stop = (event) => {
    if (free() || scrollY < limit() - 1) return;
    if (event.cancelable) event.preventDefault();
    tell();
  };

  on("wheel", (event) => {
    if (!event.ctrlKey && event.deltaY > 0 && event.deltaY > Math.abs(event.deltaX)) stop(event);
  });
  let start = null;
  on("touchstart", (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  });
  on("touchmove", (event) => {
    if (!start || event.touches.length > 1) return;
    const up = start.clientY - event.touches[0].clientY;
    if (up > 0 && up > Math.abs(start.clientX - event.touches[0].clientX)) stop(event);
  });
  on("keydown", (event) => {
    const space = event.key === " " && !event.shiftKey && !event.target.closest("button, a");
    if (space || ["ArrowDown", "PageDown", "End"].includes(event.key)) stop(event);
  });
  on("scroll", () => {
    const max = limit();
    if (free() || scrollY <= max + 1) return;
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
