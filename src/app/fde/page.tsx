import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata("/fde");

const steps: { name: string; body: string }[] = [
  {
    name: "들어가서 봅니다",
    body: "회의실에서 설명만 듣지 않습니다. 실제로 일하는 자리 옆에서 어떤 파일을 열고, 어디서 막히고, 무엇을 반복하는지 직접 봅니다",
  },
  {
    name: "작게 만들어 바로 써 봅니다",
    body: "큰 계획서를 먼저 쓰지 않습니다. 가장 불편한 일 하나를 골라 며칠 안에 써 볼 수 있는 것을 만들고, 그 일을 하는 분이 직접 써 봅니다",
  },
  {
    name: "쓰는 모습을 보며 고칩니다",
    body: "써 보면 생각과 다른 점이 꼭 나옵니다. 옆에서 보고 그 자리에서 고칩니다. 불편이 없어질 때까지 반복합니다",
  },
  {
    name: "넓히고, 남아서 관리합니다",
    body: "한 가지 일이 풀리면 옆의 일로 넓힙니다. 다 만든 뒤에도 떠나지 않고, 일이 바뀌면 프로그램도 따라 고칩니다",
  },
  {
    name: "배운 것을 제품에 담습니다",
    body: "여러 회사에서 똑같이 겪는 불편은 우리 제품 Prism에 담습니다. 그래서 다음 고객은 더 빨리 시작할 수 있습니다",
  },
];

const pairs: [string, string][] = [
  ["필요한 것을 문서로 받아 적고 시작합니다", "일하는 모습을 먼저 보고 시작합니다"],
  ["몇 달 뒤에 완성된 것을 한 번에 넘깁니다", "며칠 안에 작은 것부터 써 보게 합니다"],
  ["처음 정한 것과 다르면 따로 요청해야 합니다", "써 보고 다르면 그 자리에서 고칩니다"],
  ["넘기고 나면 끝납니다", "잘 쓰일 때까지 곁에 있습니다"],
];

export default function FdePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/fde")} />
      <section className="ed-hero" aria-labelledby="fde-title">
        <div className="wrap">
          <nav className="subnav" aria-label="기술 안의 화면">
            <Link href="/technology">핵심 기술</Link> <Link href="/use-cases">활용 사례</Link>{" "}
            <Link href="/fde" aria-current="page">
              일하는 방식
            </Link>
          </nav>
          <h1 id="fde-title">고객이 일하는 곳에 들어가서 만듭니다</h1>
          <p>
            우리 개발자는 고객 회사 안에서 함께 일하며 프로그램을 만듭니다. 이렇게 일하는 개발자를
            흔히 FDE(Forward Deployed Engineer), 곧 현장에 들어가는 개발자라고 부릅니다
          </p>
          <img
            src="/art/fde.webp"
            alt="나란히 이어진 투명한 상자들 가운데 초록 상자 하나가 같은 크기로 끼워져 있고, 그 위에 표 화면이 이어진 모습"
            width={1536}
            height={864}
            fetchPriority="high"
          />
          <p className="ed-note" style={{ marginTop: 12, fontSize: 14 }}>
            고객이 하던 일의 순서는 그대로 두고, 그 사이에 들어가 함께 일합니다
          </p>
        </div>
      </section>

      <section className="ed" aria-labelledby="fde-why">
        <div className="wrap">
          <h2 id="fde-why">왜 들어가서 일하나요</h2>
          <div className="ed-body up">
            <p>
              필요한 것을 말로 다 설명하기는 어렵습니다. 날마다 하는 일은 너무 익숙해서, 정작 무엇이
              불편한지 떠올리기 힘들기 때문입니다. 그래서 우리는 물어보는 대신 옆에서 봅니다. 그래야
              진짜 문제를 찾을 수 있습니다
            </p>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="fde-steps">
        <div className="wrap">
          <h2 id="fde-steps">이런 순서로 일합니다</h2>
          <div className="ed-body up">
            <ol className="ed-list">
              {steps.map((step, index) => (
                <li key={step.name}>
                  <span className="ed-no">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.name}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="fde-diff">
        <div className="wrap">
          <h2 id="fde-diff">무엇이 다른가요</h2>
          <div className="ed-body up">
            <div className="ed-pair">
              <div className="ed-pair-h">흔한 방식</div>
              <div className="ed-pair-h">임포트가 일하는 방식</div>
              {pairs.flatMap(([before, after]) => [
                <div key={before}>{before}</div>,
                <div key={after}>{after}</div>,
              ])}
            </div>
            <Link className="ed-more" href="/projects">
              이렇게 해 온 일 보기
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="ed ed-cta" aria-labelledby="fde-cta">
        <div className="wrap">
          <div className="ed-cta-head">
            <h2 id="fde-cta">불편한 일 하나만 알려 주세요</h2>
            <Link className="btn btn-line" href="/contact">
              문의하기
            </Link>
          </div>
          <div className="ed-body">
            <p>그 일을 하는 자리에서 함께 보고, 무엇부터 할지 정합니다</p>
          </div>
        </div>
      </section>
    </>
  );
}
