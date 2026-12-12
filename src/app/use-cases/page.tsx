import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata("/use-cases");

type Case = {
  id: string;
  title: string;
  tag: string;
  hard: string;
  how: string[];
  change: string[];
  link?: { href: string; label: string };
};

const cases: Case[] = [
  {
    id: "proposal",
    title: "투자 제안서 쓰기",
    tag: "앞으로 담으려는 모습",
    hard: "자산운용사가 투자를 받으려고 제안서를 낼 때, 엑셀에 있는 운용 실적을 제안서 표와 발표 자료에 손으로 옮겨 적습니다. 기준 날짜가 하나만 어긋나도 숫자가 틀리고, 지난번에 왜 그렇게 적었는지는 담당자의 기억에만 남아 있습니다",
    how: [
      "익숙한 표에서 '실적 채우기'를 누르면 최신 실적이 양식에 맞춰 들어갑니다",
      "공고가 요구한 날짜와 다르게 적힌 칸을 AI가 찾아, 공고 문구와 나란히 보여 줍니다",
      "어떤 펀드를 합계에서 뺐다면, 그 이유와 승인한 사람이 함께 남습니다",
    ],
    change: [
      "옮겨 적다가 틀리는 일이 줄어듭니다",
      "검토하는 사람은 확인이 필요한 칸만 봅니다",
      "담당자가 바뀌어도 지난 판단을 그대로 이어받습니다",
    ],
    link: { href: "/technology", label: "쓰인 기술 보기" },
  },
  {
    id: "logistics",
    title: "물류 창고 재고 관리",
    tag: "제품 영상 있음",
    hard: "협력 회사가 달마다 재고 엑셀 파일을 보내 줍니다. 받을 때마다 지난달 파일과 무엇이 달라졌는지 눈으로 찾고, 회사 관리표에 다시 옮겨 적어야 합니다",
    how: [
      "받은 파일을 고치지 않고 그대로 올립니다",
      "다음 달 파일이 오면 바뀐 칸만 골라서 반영합니다",
      "숫자마다 어느 파일에서 왔는지가 남습니다",
    ],
    change: [
      "파일을 받을 때마다 처음부터 다시 맞춰 보지 않아도 됩니다",
      "이 숫자가 어디서 왔는지 물으면 바로 답할 수 있습니다",
    ],
    link: { href: "/logistics", label: "물류 재고 영상 보기" },
  },
  {
    id: "ecommerce",
    title: "쇼핑몰 재고 관리",
    tag: "제품 영상 있음",
    hard: "쇼핑몰은 날마다 재고가 바뀝니다. 그때마다 새 재고 파일을 내려받아 관리표의 숫자를 하나하나 고쳐 적습니다",
    how: [
      "쇼핑몰 재고 파일을 올려 저장합니다",
      "관리표가 그 파일의 숫자로 채워집니다",
      "다음 날 자료가 오면 날짜만 바꿉니다. 관리표의 숫자가 따라 바뀝니다",
    ],
    change: [
      "날마다 되풀이하던 옮겨 적기가 날짜 바꾸기 한 번으로 줄어듭니다",
      "어제 숫자와 오늘 숫자를 나란히 볼 수 있습니다",
    ],
    link: { href: "/ecommerce", label: "이커머스 재고 영상 보기" },
  },
];

function Arrow() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function UseCasesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/use-cases")} />
      <section className="ed-hero" aria-labelledby="uc-title">
        <div className="wrap">
          <nav className="subnav" aria-label="기술 안의 화면">
            <Link href="/technology">핵심 기술</Link>{" "}
            <Link href="/use-cases" aria-current="page">
              쓰임새
            </Link>{" "}
            <Link href="/fde">일하는 방식</Link>
          </nav>
          <h1 id="uc-title">이런 일에 씁니다</h1>
          <p>
            기술은 실제 일에 쓰일 때 뜻이 있습니다. 문서로 하는 일 세 가지를 골라, 무엇이 어려웠고
            어떻게 풀며 무엇이 달라지는지 적었습니다
          </p>
          <img
            src="/art/cases.webp"
            alt="제안서, 표, 재고 목록 화면 세 개가 아래의 선 하나로 이어져 있고, 화면마다 몇 칸이 초록으로 켜진 모습"
            width={1536}
            height={864}
            fetchPriority="high"
          />
          <p className="ed-note" style={{ marginTop: 12, fontSize: 14 }}>
            아래 내용은 제품으로 보여 드리는 예시입니다. 특정 고객의 사례가 아닙니다
          </p>
        </div>
      </section>

      {cases.map((item) => (
        <section key={item.id} className="ed" aria-labelledby={`uc-${item.id}`}>
          <div className="wrap">
            <h2 id={`uc-${item.id}`}>{item.title}</h2>
            <div className="ed-body up">
              <span className="ed-tag">{item.tag}</span>
              <h3>어려움</h3>
              <p>{item.hard}</p>
              <h3>이렇게 풉니다</h3>
              <ul className="ed-points">
                {item.how.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <h3>달라지는 점</h3>
              <ul className="ed-points">
                {item.change.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {item.link ? (
                <Link className="ed-more" href={item.link.href}>
                  {item.link.label}
                  <Arrow />
                </Link>
              ) : null}
            </div>
          </div>
        </section>
      ))}

      <section className="ed ed-cta" aria-labelledby="uc-cta">
        <div className="wrap">
          <div className="ed-cta-head">
            <h2 id="uc-cta">우리 회사 일도 비슷하다면</h2>
            <Link className="btn btn-line" href="/contact">
              문의하기
            </Link>
          </div>
          <div className="ed-body">
            <p>되풀이해서 옮겨 적는 문서 하나를 알려 주세요. 그 일부터 함께 살펴봅니다</p>
          </div>
        </div>
      </section>
    </>
  );
}
