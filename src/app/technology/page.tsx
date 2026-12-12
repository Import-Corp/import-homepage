import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMetadata("/technology");

const techs: { name: string; term: string; body: string; example: string }[] = [
  {
    name: "일할수록 넓어지는 업무 지도",
    term: "온톨로지 · Self-Evolving Ontology",
    body: "문서를 쓰고 검토하다 보면 회사에서 쓰는 말과 그 사이의 관계가 드러납니다. 이것을 연결해 회사의 업무 지도를 만들고, 다음 문서를 쓸 때 다시 꺼내 씁니다",
    example:
      "제안서에 반복해서 나오는 펀드, 운용사, 운용하는 사람을 연결해 두면, 다음 제안서에서 다시 찾지 않아도 됩니다",
  },
  {
    name: "파일 종류를 가리지 않는 문서",
    term: "Universal Document Engine",
    body: "엑셀, 워드, 파워포인트, PDF, 한글 파일 어느 것이든 표와 항목의 뜻을 그대로 읽습니다. 같은 숫자를 여러 양식에 맞춰 넣어 줍니다",
    example: "엑셀로 관리하는 실적을 제안서의 표와 발표 자료에 각각 맞는 모양으로 넣습니다",
  },
  {
    name: "검토를 미리 준비하는 AI",
    term: "Autonomous Review Engine",
    body: "지난번과 달라진 곳, 자료끼리 서로 맞지 않는 곳, 빠뜨린 요구사항을 AI가 먼저 찾아 둡니다. 사람은 확인할 곳만 보면 됩니다",
    example:
      "공고가 요구한 기준 날짜와 제안서에 적은 날짜가 다르면, 해당 칸과 공고 문구를 나란히 보여 줍니다",
  },
  {
    name: "결정한 이유를 기억하는 기록",
    term: "Decision Memory",
    body: "결론만 남기지 않습니다. 그때 본 자료, 적용한 기준, 예외로 둔 이유, 승인한 사람까지 함께 남겨서 왜 그렇게 정했는지 나중에 다시 볼 수 있습니다",
    example: "어떤 펀드를 실적 합계에서 뺀 이유와 승인 기록을 다음 제출 때 바로 확인합니다",
  },
  {
    name: "회사 일의 흐름을 미리 돌려 보기",
    term: "디지털 트윈 · Organizational Digital Twin",
    body: "누가 어떤 문서를 맡고 누구의 승인을 거치는지를 바탕으로 일의 흐름을 그대로 옮겨 놓습니다. 조건이 바뀌면 어디에 영향이 가는지 미리 볼 수 있습니다",
    example: "제출 마감이 앞당겨지면 어느 자료 모으기와 승인 단계에서 막히는지 확인합니다",
  },
  {
    name: "맡긴 범위 안에서 일하는 AI",
    term: "에이전트 · Trusted Autonomous Agents",
    body: "AI가 허락받은 범위 안에서 자료를 모으고, 초안을 쓰고, 검토를 요청합니다. 다음 단계로 넘어갈지는 정해 둔 승인 규칙을 따릅니다",
    example:
      "최신 실적을 찾아 초안을 준비하고, 승인하는 사람의 확인을 받은 뒤에 제출용 파일을 만듭니다",
  },
  {
    name: "숫자마다 따라다니는 근거",
    term: "Verifiable Knowledge",
    body: "문서의 숫자 하나하나에 어느 자료에서 왔는지, 언제 기준인지, 어떻게 계산했는지, 누가 확인했는지가 붙어 있습니다",
    example: "제안서의 금액을 누르면 원래 자료와 적용한 환율, 단위를 바꾼 과정을 볼 수 있습니다",
  },
  {
    name: "기술을 몰라도 쓸 수 있는 화면",
    term: "Invisible UX",
    body: "어려운 구조를 따로 배우지 않아도 됩니다. 문서를 쓰고 검토하는 화면에서 필요한 자료와 확인 버튼이 바로 나옵니다",
    example:
      "익숙한 표에서 '실적 채우기'를 누르면, 자동으로 들어간 숫자와 확인이 필요한 칸을 그 자리에서 봅니다",
  },
];

const layers = [
  ["일을 돕는 AI", "허락받은 범위 안에서 자료를 모으고 초안을 씁니다"],
  ["문서", "엑셀처럼 익숙한 화면에서 쓰고 검토합니다"],
  ["업무 지도", "회사에서 쓰는 말과 판단한 이유를 서로 연결합니다"],
  ["연결과 확인", "회사의 다른 프로그램과 연결하고, 숫자의 근거를 확인합니다"],
];

export default function TechnologyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/technology")} />
      <section className="ed-hero" aria-labelledby="tech-title">
        <div className="wrap">
          <nav className="subnav" aria-label="기술 안의 화면">
            <Link href="/technology" aria-current="page">
              핵심 기술
            </Link>{" "}
            <Link href="/use-cases">활용 사례</Link> <Link href="/fde">일하는 방식</Link>
          </nav>
          <h1 id="tech-title">문서로 하는 회사 일을, AI가 도울 수 있게</h1>
          <p>
            회사 일의 많은 부분은 문서를 쓰고 검토하는 일입니다. 그때 쌓이는 숫자와 판단한 이유를
            버리지 않고 다음 일에 다시 쓰게 하는 것이 우리 기술의 목표입니다
          </p>
          <img
            src="/art/layers.webp"
            alt="시스템 판, 점과 선이 이어진 판, 표 화면, AI 도우미가 놓인 판이 차례로 떠 있고 선이 판 사이를 연결한 모습"
            width={1400}
            height={788}
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="ed" aria-labelledby="tech-layers">
        <div className="wrap">
          <h2 id="tech-layers">네 가지가 함께 움직입니다</h2>
          <div className="ed-body up">
            <p>
              위 그림에서 위에 있는 판부터 차례대로입니다. 저마다 맡은 일이 다르고, 서로 연결되어
              있습니다
            </p>
            <dl className="ed-rows">
              {layers.map(([name, note]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{note}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="tech-eight">
        <div className="wrap">
          <h2 id="tech-eight">여덟 가지 기술</h2>
          <div className="ed-body up">
            <p>
              Prism에 담아 가고 있는 기술입니다. 투자 제안서 한 건을 쓰는 일을 예로 들어, 기술마다
              어디에 쓰이는지 적었습니다
            </p>
            <ol className="ed-list" style={{ marginTop: 56 }}>
              {techs.map((tech, index) => (
                <li key={tech.name}>
                  <span className="ed-no">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{tech.name}</h3>
                    <small>{tech.term}</small>
                    <p>{tech.body}</p>
                    <p className="ed-eg">예: {tech.example}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="ed-note">
              여덟 가지는 Prism이 가려는 방향입니다. 지금 쓸 수 있는 기능은 Prism 화면에서 직접
              확인하실 수 있습니다
            </p>
            <Link className="ed-more" href="/prism">
              Prism 실제 화면 보기
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </Link>
            <Link className="ed-more" href="/use-cases">
              실제 일에서 쓰이는 모습 보기
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="ed ed-cta" aria-labelledby="tech-cta">
        <div className="wrap">
          <div className="ed-cta-head">
            <h2 id="tech-cta">우리 회사 문서에도 될지 궁금하다면</h2>
            <Link className="btn btn-line" href="/contact">
              문의하기
            </Link>
          </div>
          <div className="ed-body">
            <p>지금 쓰는 엑셀 파일 하나를 보여 주시면, 어디까지 되는지 함께 살펴봅니다</p>
          </div>
        </div>
      </section>
    </>
  );
}
