"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";

type Kind = keyof typeof hints;
const hints = {
  product: "쓰는 문서와 궁금한 점",
  support: "쓰는 제품과 겪는 문제",
  etc: "문의할 내용",
};

export default function ContactForm() {
  const [kind, setKind] = useState<Kind>("product");
  const [toast, setToast] = useState({ text: "", shown: false });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const say = (text: string) => {
    setToast({ text, shown: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast({ text, shown: false }), 4000);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const invalid = event.currentTarget.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      "input:invalid, textarea:invalid",
    );
    const blank = [
      ...event.currentTarget.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
        ".input[required]",
      ),
    ].find((field) => !field.value.trim());
    if (blank) {
      blank.focus();
      return say("빈 항목이 있습니다");
    }
    if (invalid) {
      invalid.focus();
      return say(
        invalid.name === "agree"
          ? "개인정보 수집과 이용 동의가 필요합니다"
          : "이메일 주소를 확인해 주세요",
      );
    }
    // TODO: 문의를 받을 곳(메일, 슬랙 등)이 정해지면 여기서 보낸다
    say("문의를 받는 곳이 아직 연결되지 않았습니다");
  };

  return (
    <>
      <form onSubmit={onSubmit} className="form" noValidate>
        <fieldset className="field">
          <legend>문의 유형</legend>
          <div className="seg">
            <label>
              <input
                type="radio"
                name="kind"
                value="product"
                checked={kind === "product"}
                onChange={() => setKind("product")}
              />
              <span>개발·제품 문의</span>
            </label>{" "}
            <label>
              <input
                type="radio"
                name="kind"
                value="support"
                checked={kind === "support"}
                onChange={() => setKind("support")}
              />
              <span>쓰는 중 도움</span>
            </label>{" "}
            <label>
              <input
                type="radio"
                name="kind"
                value="etc"
                checked={kind === "etc"}
                onChange={() => setKind("etc")}
              />
              <span>투자·제휴·기타</span>
            </label>
          </div>
        </fieldset>
        <div className="two">
          <div className="field">
            <label htmlFor="f-name">이름</label>
            <input className="input" id="f-name" name="name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="f-org">회사</label>
            <input className="input" id="f-org" name="org" autoComplete="organization" required />
          </div>
        </div>
        <div className="field">
          <label htmlFor="f-mail">이메일</label>
          <input
            className="input"
            id="f-mail"
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="f-body">문의 내용</label>
          <textarea className="input" id="f-body" name="body" placeholder={hints[kind]} required />
        </div>
        <div className="agree">
          <dl className="agree-facts">
            <dt>수집 항목</dt>
            <dd>이름, 회사, 이메일, 문의 내용</dd>
            <dt>이용 목적</dt>
            <dd>문의 답변</dd>
            <dt>보관 기간</dt>
            <dd>[확정 필요]</dd>
          </dl>
          <label className="check">
            <input type="checkbox" id="f-agree" name="agree" required />
            <span className="box" aria-hidden="true">
              <svg
                width={12}
                height={12}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <span>개인정보 수집과 이용에 동의합니다</span>
          </label>{" "}
          <Link className="agree-link" href="/privacy">
            개인정보처리방침
          </Link>
        </div>
        <button className="btn btn-main" type="submit">
          문의 보내기
        </button>
      </form>
      <div className={toast.shown ? "toast in" : "toast"} role="status" aria-live="polite">
        {toast.text}
      </div>
    </>
  );
}
