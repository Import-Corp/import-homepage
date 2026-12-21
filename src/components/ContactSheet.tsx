"use client";
// 셀에 적는 문의서. 문의 화면(src/app/contact)에서 쓴다. 스타일은 src/styles/contact.css
// Prism 화면처럼 표의 흰 칸에 문의를 적고, 위 줄의 「문의 보내기」로 보낸다.
// 보낸 문의는 Prism 「임포트(주)」 문의함으로 간다(받는 곳 NEXT_PUBLIC_INQUIRY_URL). 숨은 칸 contact_hp 와 화면을 연 뒤 지난 시간 t 로 봇을 거른다.

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  type SyntheticEvent,
} from "react";
import Link from "next/link";
import { track } from "@/lib/track";

const kinds = [
  { value: "product", label: "개발 문의", cell: "B3", hint: "만들고 싶은 프로그램이나 불편한 일, 궁금한 점을 적어 주세요" },
  { value: "support", label: "쓰는 중 도움", cell: "C3", hint: "쓰는 제품과 겪는 문제를 적어 주세요" },
  { value: "etc", label: "그 밖의 문의", cell: "D3", hint: "투자, 제휴, 그 밖에 문의할 내용을 적어 주세요" },
] as const;
type Kind = (typeof kinds)[number]["value"];

const GUIDE = "흰 칸에 적고 문의 보내기를 눌러 주세요";
const FILE_HINT = "지금 쓰는 엑셀, 한글 파일";
const LAST_ROW = 21;
const INQUIRY_URL = process.env.NEXT_PUBLIC_INQUIRY_URL || "https://workspace.import.town/api/inbox/inquiry";
const SEND_FAIL = "보내지 못했습니다. 잠시 뒤 다시 보내 주세요";
const sentText = (id: string) => (id ? `문의를 보냈습니다. 접수 번호는 ${id}입니다. 담당자가 이메일로 답드립니다` : "문의를 보냈습니다. 담당자가 이메일로 답드립니다");

type Field = HTMLInputElement | HTMLTextAreaElement;
const at = (row: number, span = 1): CSSProperties => ({
  gridRow: span > 1 ? `${row + 1} / span ${span}` : row + 1,
});

export interface ContactSheetProps {
  className?: string;
  style?: CSSProperties;
}

export default function ContactSheet({ className, style }: ContactSheetProps) {
  const [kind, setKind] = useState<Kind>("product");
  const [fx, setFx] = useState({ cell: "B3", value: "개발 문의" });
  const [note, setNote] = useState({ text: GUIDE, bad: false });
  const [status, setStatus] = useState("준비");
  const [fileName, setFileName] = useState("");
  // 칸 id → 그 칸이 막힌 이유. 이유는 칸 안에도 보인다
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState({ text: "", shown: false });
  const form = useRef<HTMLFormElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const bodyBase = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const opened = useRef(0);
  const busy = useRef(false);
  const [sending, setSending] = useState(false);
  // 보낸 뒤: 접수 번호(받은 척하고 거른 때는 빈 글). null 이면 쓰는 중. 보낸 문의서는 적은 그대로 잠근다
  const [sent, setSent] = useState<string | null>(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { opened.current = Date.now(); }, []);

  // 다른 화면에서 유형을 골라 들어온 때: /contact?type=support
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("type");
    if (!want || want === "product") return;
    form.current?.querySelector<HTMLInputElement>(`input[name="kind"][value="${CSS.escape(want)}"]`)?.click();
  }, []);

  const say = (text: string) => {
    setToast({ text, shown: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast({ text, shown: false }), 4000);
  };

  // 수식 줄: 지금 고른 칸의 주소와 내용
  const show = (el: EventTarget | null) => {
    if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) return;
    const cell = el.dataset.cell;
    if (!cell) return;
    let value = el.value;
    if (el instanceof HTMLInputElement) {
      if (el.type === "radio") value = kinds.find((k) => k.value === el.value)?.label ?? "";
      if (el.type === "checkbox") value = el.checked ? "동의함" : "";
      if (el.type === "file") value = el.files?.[0]?.name ?? "";
    }
    setFx({ cell, value: value.replace(/\s+/g, " ") });
  };

  const onInput = (event: SyntheticEvent<HTMLFormElement>) => {
    const el = event.target as Field;
    if (el !== document.activeElement && el.type !== "file") return;
    show(el);
    setStatus("입력 중");
    if (errors[el.id]) {
      // 고치기 시작하면 그 칸의 표시를 지운다
      const rest = { ...errors };
      delete rest[el.id];
      setErrors(rest);
      if (!Object.keys(rest).length) setNote({ text: GUIDE, bad: false });
    }
    if (el instanceof HTMLTextAreaElement) {
      // 문의 내용이 길어지면 칸이 아래로 늘어난다
      if (!bodyBase.current) bodyBase.current = el.parentElement?.clientHeight ?? 0;
      el.style.height = "auto";
      el.style.height = `${Math.max(el.scrollHeight, bodyBase.current)}px`;
    }
  };

  // 한 칸을 확인해 막힌 이유를 돌려준다. 괜찮으면 빈 글자
  const check = (el: Field): string => {
    const value = el.value.trim();
    if (el.id === "f-agree") return (el as HTMLInputElement).checked ? "" : "동의가 필요합니다";
    if (el.required && !value) return "비어 있습니다";
    if (el.id === "f-mail" && !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(value)) {
      return "이메일 주소를 확인해 주세요";
    }
    if (el.id === "f-tel" && value) {
      const digits = value.replace(/\D/g, "").length;
      if (!/^[\d+\-() ]+$/.test(value) || digits < 8 || digits > 15) return "전화번호를 확인해 주세요";
    }
    return "";
  };

  // 이메일과 연락처는 적고 칸을 벗어날 때 바로 확인한다
  const onBlur = (event: SyntheticEvent<HTMLFormElement>) => {
    setStatus("준비");
    const el = event.target as Field;
    if ((el.id !== "f-mail" && el.id !== "f-tel") || !el.value.trim()) return;
    const why = check(el);
    if (why) setErrors((now) => ({ ...now, [el.id]: why }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy.current) return;
    const target = event.currentTarget;
    const fields = [...target.querySelectorAll<Field>("[data-check]")];
    const found: Record<string, string> = {};
    for (const field of fields) {
      const why = check(field);
      if (why) found[field.id] = why;
    }
    setErrors(found);
    const first = fields.find((field) => found[field.id]);
    if (first) {
      const more = Object.keys(found).length - 1;
      const name = first.dataset.check;
      setNote({
        text: `${name} 칸: ${found[first.id]}${more ? ` (그 밖에 ${more}칸)` : ""}`,
        bad: true,
      });
      first.focus();
      return;
    }
    setNote({ text: GUIDE, bad: false });
    busy.current = true;
    setSending(true);
    setStatus("보내는 중");
    try {
      const data = new FormData(target);
      data.set("t", String(Date.now() - opened.current)); // 화면을 연 뒤 지난 ms — 서버는 손님 시계와 견주지 않는다
      const res = await fetch(INQUIRY_URL, { method: "POST", body: data });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string; error?: string };
      if (!res.ok || !json.ok) {
        setNote({ text: json.error || SEND_FAIL, bad: true });
        track("inquiry_error", { status: res.status });
        say(json.error || SEND_FAIL);
        setStatus("준비");
        return;
      }
      // 칸을 비우지 않는다 — 보낸 문의서를 적은 그대로 잠가 「보냈다」가 화면에 남게(새 문의는 단추로)
      setSent(json.id || "");
      track("generate_lead", { inquiry_kind: kind, has_file: Boolean((data.get("file") as File | null)?.size) });
      setNote({ text: sentText(json.id || ""), bad: false });
      say(json.id ? `문의를 보냈습니다. 접수 번호 ${json.id}` : "문의를 보냈습니다");
      setStatus("보냄");
    } catch {
      setNote({ text: SEND_FAIL, bad: true });
      say(SEND_FAIL);
      setStatus("준비");
    } finally {
      busy.current = false;
      setSending(false);
    }
  };

  /** 새 문의 쓰기: 보낸 문의서를 비우고 처음으로 */
  const restart = () => {
    form.current?.reset();
    setSent(null);
    setKind("product");
    setFileName("");
    setErrors({});
    setFx({ cell: "B3", value: "개발 문의" });
    setNote({ text: GUIDE, bad: false });
    setStatus("준비");
    opened.current = Date.now();
    requestAnimationFrame(() => form.current?.querySelector<HTMLInputElement>("#f-org")?.focus());
  };

  const dropFile = () => {
    if (!file.current) return;
    file.current.value = "";
    setFileName("");
    setFx({ cell: "B8", value: "" });
    file.current.focus();
  };

  const col = fx.cell.charAt(0);
  const row = Number(fx.cell.slice(1));
  const bad = (id: string) => (errors[id] ? true : undefined);
  const why = (id: string) =>
    errors[id] ? (
      <span className="sq-why" id={`${id}-why`}>
        {errors[id]}
      </span>
    ) : null;
  const whyId = (id: string) => (errors[id] ? `${id}-why` : undefined);
  const rowHead = (n: number) => (
    <div key={`r${n}`} className={n === row ? "g-row g-on" : "g-row"} aria-hidden="true" style={at(n)}>
      {n}
    </div>
  );
  const label = (n: number, text: string, htmlFor?: string, optional = false, span = 1) => {
    const inner = (
      <>
        {text}
        {optional && <i>선택</i>}
      </>
    );
    return htmlFor ? (
      <label className="g-head sq-lab" htmlFor={htmlFor} style={at(n, span)}>
        {inner}
      </label>
    ) : (
      <div className="g-head sq-lab" style={at(n, span)}>
        {inner}
      </div>
    );
  };
  const readOnly = (n: number, name: string, text: ReactNode) => (
    <>
      {label(n, name)}
      <div className="sq-in sq-ro" style={at(n)}>
        <span className="sq-txt">{text}</span>
      </div>
    </>
  );

  return (
    <>
      <form
        ref={form}
        className={`app sq-app${sent !== null ? " sent" : ""}${className ? ` ${className}` : ""}`}
        style={style}
        onSubmit={onSubmit}
        onFocus={(event) => show(event.target)}
        onBlur={onBlur}
        onInput={onInput}
        onChange={(event) => show(event.target)}
        noValidate
      >
        <input className="sq-trap" type="text" name="contact_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" defaultValue="" />
        <div className="a-top">
          <div className="a-brand">
            <span className="a-logo">
              <svg className="ic" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                <path d="M8 13h2" />
                <path d="M14 13h2" />
                <path d="M8 17h2" />
                <path d="M14 17h2" />
              </svg>
            </span>
            <b>워크스페이스 엔진</b>
          </div>
          <span className="a-sep" />
          <span className="a-file">문의서.xlsx</span>
          <span className="a-grow" />
          {sent !== null ? (
            <button key="restart" className="a-btn a-main" type="button" onClick={(e) => { e.preventDefault(); restart(); }}>
              <svg className="ic" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
              새 문의 쓰기
            </button>
          ) : (
          <button key="send" className="a-btn a-main" type="submit" disabled={sending} aria-busy={sending}>
            <svg className="ic" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
            문의 보내기
          </button>
          )}
        </div>
        <div className="a-fx" aria-hidden="true">
          <span className="a-addr">{fx.cell}</span>
          <span className="a-fxm">fx</span>
          <span className="a-val">{fx.value}</span>
        </div>
        <div className={note.bad ? "a-line sq-line bad" : sent !== null ? "a-line sq-line ok" : "a-line sq-line"} role="status" aria-live="polite">
          <span className="a-ok">
            {sent !== null ? (
              <svg className="ic" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            ) : (
              <svg className="ic" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            )}
          </span>
          <span>{note.text}</span>
        </div>
        <div className="a-sheet" inert={sent !== null}>
          <div className="a-grid sq-grid">
            <div className="g-corner" aria-hidden="true" />
            {["A", "B", "C", "D"].map((c) => (
              <div key={c} className={c === col ? "g-col g-on" : "g-col"} aria-hidden="true">
                {c}
              </div>
            ))}
            {Array.from({ length: LAST_ROW }, (_, i) => rowHead(i + 1))}

            <div className="sq-wide g-title" style={at(1)}>
              문의서
            </div>
            <div className="sq-blank" style={at(2)} />

            <div className="g-head sq-lab" id="l-kind" style={at(3)}>
              문의 유형
            </div>
            <div className="sq-group" role="radiogroup" aria-labelledby="l-kind">
              {kinds.map((k) => (
                <label key={k.value} className="sq-pick" style={at(3)}>
                  <input
                    type="radio"
                    name="kind"
                    value={k.value}
                    data-cell={k.cell}
                    defaultChecked={k.value === "product"}
                    onChange={() => setKind(k.value)}
                  />
                  <span>{k.label}</span>
                </label>
              ))}
            </div>

            {label(4, "회사", "f-org")}
            <div className="sq-in" style={at(4)}>
              <input id="f-org" name="org" autoComplete="organization" placeholder="회사 이름" maxLength={80} data-cell="B4" data-check="회사" aria-invalid={bad("f-org")} aria-describedby={whyId("f-org")} required />
              {why("f-org")}
            </div>
            {label(5, "이름", "f-name")}
            <div className="sq-in" style={at(5)}>
              <input id="f-name" name="name" autoComplete="name" placeholder="담당자 이름" maxLength={40} data-cell="B5" data-check="이름" aria-invalid={bad("f-name")} aria-describedby={whyId("f-name")} required />
              {why("f-name")}
            </div>
            {label(6, "이메일", "f-mail")}
            <div className="sq-in" style={at(6)}>
              <input id="f-mail" name="email" type="email" autoComplete="email" placeholder="답을 받을 이메일" maxLength={120} data-cell="B6" data-check="이메일" aria-invalid={bad("f-mail")} aria-describedby={whyId("f-mail")} required />
              {why("f-mail")}
            </div>
            {label(7, "연락처", "f-tel", true)}
            <div className="sq-in" style={at(7)}>
              <input id="f-tel" name="tel" type="tel" autoComplete="tel" placeholder="전화번호" maxLength={30} data-cell="B7" data-check="연락처" aria-invalid={bad("f-tel")} aria-describedby={whyId("f-tel")} />
              {why("f-tel")}
            </div>
            {label(8, "쓰는 파일", "f-file", true)}
            <div className="sq-in" style={at(8)}>
              <label className="sq-file">
                <input
                  ref={file}
                  type="file"
                  id="f-file"
                  name="file"
                  accept=".xlsx,.xls,.hwpx,.hwp,.pptx,.pdf,.csv"
                  data-cell="B8"
                  onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
                />
                <span className="sq-file-btn">파일 고르기</span>
                <span className={fileName ? "sq-file-name has" : "sq-file-name"}>{fileName || FILE_HINT}</span>
              </label>
              {fileName && (
                <button className="sq-file-x" type="button" onClick={dropFile}>
                  빼기
                </button>
              )}
            </div>
            {label(9, "문의 내용", "f-body", false, 5)}
            <div className="sq-in" style={at(9, 5)}>
              <textarea
                id="f-body"
                name="body"
                placeholder={kinds.find((k) => k.value === kind)?.hint}
                maxLength={2000}
                data-cell="B9"
                data-check="문의 내용"
                aria-invalid={bad("f-body")}
                aria-describedby={whyId("f-body")}
                required
              />
              {why("f-body")}
            </div>
            <div className="sq-blank" style={at(14)} />

            <div className="sq-wide sq-sub" style={at(15)}>
              개인정보 수집과 이용 안내
            </div>
            {readOnly(
              16,
              "수집 항목",
              <>
                이름, 회사, 이메일, 문의 내용
                <br />
                연락처와 파일은 적거나 올리신 경우에만 수집합니다
              </>,
            )}
            {readOnly(17, "이용 목적", "문의 내용 확인과 답변")}
            {readOnly(18, "보유 기간", "처리를 마친 날부터 1년")}
            {readOnly(19, "동의 거부", "동의하지 않으실 수 있습니다. 다만 동의하지 않으시면 문의를 받을 수 없습니다")}
            {label(20, "동의", "f-agree")}
            <div className="sq-in" style={at(20)}>
              <label className="sq-agree">
                <input type="checkbox" id="f-agree" name="agree" data-cell="B20" data-check="동의" aria-invalid={bad("f-agree")} aria-describedby={whyId("f-agree")} required />
                <span className="sq-box" aria-hidden="true">
                  <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span>개인정보 수집과 이용에 동의합니다 (필수)</span>
              </label>
              {why("f-agree")}
              <Link className="sq-link" href="/privacy">
                개인정보처리방침
              </Link>
            </div>
            <div className="sq-blank" style={at(21)} />
          </div>
        </div>
        <div className="sq-tabs" aria-hidden="true">
          <span className="on">문의서</span>
          <span className="a-grow" />
          <span>{status}</span>
          <span className="sq-zoom">100%</span>
        </div>
      </form>
      <div className={toast.shown ? "toast in" : "toast"} role="status" aria-live="polite">
        {toast.text}
      </div>
    </>
  );
}
