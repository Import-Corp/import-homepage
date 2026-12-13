import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Fragment } from "react";
import SubNav from "@/components/SubNav";

export const metadata = pageMetadata("/technology");

const techs: { name: string; term: string; body: string; next?: boolean }[] = [
  {
    name: "일할수록 넓어지는 업무 지도",
    term: "온톨로지, Self-Evolving Ontology",
    body: "문서를 다룰 때마다 회사의 업무 개념이 표준 항목으로 쌓입니다. 새로 발견한 개념은 담당자 승인을 거쳐 지도에 더해지므로, 쓸수록 회사를 더 잘 아는 시스템이 됩니다",
  },
  {
    name: "파일 종류를 가리지 않는 문서",
    term: "Universal Document Engine",
    body: "엑셀 원본의 서식과 구조를 그대로 지키면서 값을 채우고 고칩니다. 지금은 엑셀이 되고, 한글, 워드, PPT로 지원 범위를 넓혀 가고 있습니다",
  },
  {
    name: "검토를 미리 준비하는 AI",
    term: "Autonomous Review Engine",
    body: "제출 전에 칸마다 ERP 값과 지난 제출 문서를 대조해, 사람이 확인해야 할 곳만 먼저 보여 줍니다. 검토 시간이 확인이 필요한 곳에만 쓰입니다",
  },
  {
    name: "결정한 이유를 기억하는 기록",
    term: "Decision Memory",
    body: "「이번 제출에만 이 값으로」 같은 사람의 판단과 그 이유가 회사의 기록으로 남습니다. 담당자가 바뀌어도 같은 질문을 다시 하지 않습니다",
  },
  {
    name: "맡긴 범위 안에서 일하는 AI",
    term: "에이전트, Trusted Autonomous Agents",
    body: "AI는 조회하고 정리하는 데까지 일하고, 값을 확정하는 일은 사람이 합니다. 중요한 예외는 다른 사람의 승인을 거쳐야 제출됩니다. 금융 업무에 맞는 통제 구조입니다",
  },
  {
    name: "숫자마다 따라다니는 근거",
    term: "Verifiable Knowledge",
    body: "모든 숫자에 출처가 붙습니다. ERP에서 왔는지, 계산했는지, 사람이 고쳤는지, 어느 기준일의 값인지까지 바로 확인할 수 있습니다",
  },
  {
    name: "기술을 몰라도 쓸 수 있는 화면",
    term: "Invisible UX",
    body: "늘 쓰던 엑셀 표 위에서 확인하고 고칩니다. 화면의 말은 업무 용어 그대로라 따로 배우지 않아도 됩니다",
  },
  {
    name: "회사 일의 흐름을 미리 돌려 보기",
    term: "디지털 트윈, Organizational Digital Twin",
    body: "쌓인 업무 지도와 결정 기록을 바탕으로, 업무를 바꾸기 전에 그 영향을 미리 돌려 보는 기능을 다음 단계로 준비하고 있습니다",
    next: true,
  },
];

const groups = [
  { title: "지금 되는 것", items: techs.filter((tech) => !tech.next) },
  { title: "다음 단계로 준비하는 것", items: techs.filter((tech) => tech.next) },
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
          <SubNav group="prism" current="/technology" />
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
            <p>일곱 가지는 지금 Prism에서 되는 것이고, 한 가지는 다음 단계로 준비하고 있습니다</p>
            {groups.map((group) => (
              <Fragment key={group.title}>
                <h3 className="ed-sub">{group.title}</h3>
                <ol className="ed-list" style={{ marginTop: 16 }}>
                  {group.items.map((tech) => (
                    <li key={tech.name}>
                      <span className="ed-no">
                        {String(techs.indexOf(tech) + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h4>{tech.name}</h4>
                        <small>{tech.term}</small>
                        <p>{tech.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Fragment>
            ))}
            <p className="ed-note">
              엑셀에서 시작했습니다. 앞으로 엑셀뿐 아니라 모든 문서 작업을 지원할 계획입니다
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
