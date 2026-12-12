import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import HeroField from "@/components/HeroField";
import PrismReel from "@/components/PrismReel";
import { clients, countBy, facts, milestones, projects, sectors, years } from "@/data/projects";

export const metadata = pageMetadata("/");

const half = Math.ceil(clients.length / 2);
const rails = [clients.slice(0, half), clients.slice(half)];

export default function HomePage() {
  return (
    <>
      <section className="cp-hero" aria-labelledby="hero-title">
        <HeroField />
        <div className="wrap">
          <p className="cp-code" aria-hidden="true">
            <i>import</i> {"{ AI, 데이터, 자동화 }"} <i>from</i> <b>&quot;새 기술&quot;</b>
          </p>
          <h1 className="cp-h1" id="hero-title">
            새 기술을,
            <br />
            하던 일 <span className="hand">안으로</span>
          </h1>
          <p className="cp-lead">
            임포트는 금융, 공공, 제조 현장의 업무 시스템을 만들어 온 소프트웨어 회사입니다. 그
            현장에서 배운 것으로 문서 업무 제품 Prism을 만듭니다
          </p>
          <div className="btns">
            <Link className="btn btn-main" href="/contact">
              문의하기
            </Link>{" "}
            <Link className="btn btn-line" href="/company">
              회사 소개 보기
            </Link>
          </div>
          <dl className="cp-stats">
            <div>
              <dt>설립</dt>
              <dd>{facts.founded}</dd>
            </div>
            <div>
              <dt>수행 프로젝트</dt>
              <dd>
                {facts.projects}
                <small>건</small>
              </dd>
            </div>
            <div>
              <dt>함께한 기관과 기업</dt>
              <dd>
                {facts.clients}
                <small>곳</small>
              </dd>
            </div>
            <div>
              <dt>구성원</dt>
              <dd>
                {facts.members}
                <small>명</small>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="m-sec" aria-labelledby="m-name">
        <div className="wrap cp-name">
          <div className="up">
            <p className="t-tail">임포트라는 이름</p>
            <h2 className="t-title" id="m-name">
              이름이 곧 하는 일입니다
            </h2>
            <p className="t-body">
              import는 밖에 있는 것을 안으로 들여온다는 뜻입니다. 우리는 새 기술을 고객이 하던 일
              안으로 들여옵니다
            </p>
            <p className="t-body">
              쓰던 문서와 하던 순서는 그대로 둡니다. 그래야 새 기술이 일이 아니라 도움이 됩니다
            </p>
          </div>
          <div
            className="cp-gate up"
            role="img"
            aria-label="AI, 데이터, 자동화가 중괄호 안의 하던 일(엑셀과 한글 문서, 업무 시스템)로 들어오는 그림"
          >
            <ul className="cp-in">
              <li>AI</li>
              <li>데이터</li>
              <li>자동화</li>
            </ul>
            <span className="cp-flow" />
            <div className="cp-brace">
              <span>{"{"}</span>
              <div>
                <p>하던 일</p>
                <ul>
                  <li>엑셀과 한글 문서</li>
                  <li>업무 시스템</li>
                  <li>일하던 순서</li>
                </ul>
              </div>
              <span>{"}"}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="m-sec" aria-labelledby="m-biz">
        <div className="wrap">
          <div className="m-head up">
            <div>
              <p className="t-tail">사업</p>
              <h2 className="t-title" id="m-biz">
                만들고, 잇고, 제품으로 남깁니다
              </h2>
              <p className="t-body">영업, 구축, 연구가 한 회사 안에서 이어집니다</p>
            </div>
          </div>
          <div className="cp-biz up">
            <Link className="pan" href="/si">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <rect x="6" y="8" width="36" height="9" rx="2" />
                <rect x="6" y="20" width="36" height="9" rx="2" />
                <rect x="6" y="32" width="36" height="9" rx="2" />
                <path d="M12 12.5h4M12 24.5h4M12 36.5h4" />
              </svg>
              <h3 className="t-name">시스템 통합</h3>
              <p className="t-small">
                금융의 영업과 청약, 공공의 포털과 교육관리, 제조의 기준정보까지. 업무 시스템을
                만들고 운영합니다
              </p>
              <span className="lnk">
                시스템 통합 보기 <Arrow />
              </span>
            </Link>
            <Link className="pan" href="/service">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r="6" />
                <circle cx="9" cy="12" r="3" />
                <circle cx="39" cy="12" r="3" />
                <circle cx="9" cy="36" r="3" />
                <circle cx="39" cy="36" r="3" />
                <path d="m11.5 14 8 6M36.5 14l-8 6M11.5 34l8-6M36.5 34l-8-6" />
              </svg>
              <h3 className="t-name">AI와 데이터 솔루션</h3>
              <p className="t-small">
                연구소가 AI 솔루션과 데이터 솔루션을 개발합니다. 쓰던 문서와 하던 순서 위에서 업무를
                자동화합니다
              </p>
              <span className="lnk">
                업무 자동화 보기 <Arrow />
              </span>
            </Link>
            <Link className="pan" href="/prism">
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <rect x="7" y="7" width="34" height="34" rx="3" />
                <path d="M7 17h34M7 27h34M19 7v34M30 7v34" />
                <rect className="on" x="19" y="17" width="11" height="10" />
              </svg>
              <h3 className="t-name">제품, Prism</h3>
              <p className="t-small">
                엑셀 양식 그대로 쓰는 워크스페이스 엔진. 쓰는 순간, 문서가 회사 데이터가 됩니다
              </p>
              <span className="lnk">
                Prism 보기 <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="m-sec cp-work" aria-labelledby="m-work">
        <div className="wrap">
          <div className="m-head up">
            <div>
              <p className="t-tail">수행 실적</p>
              <h2 className="t-title" id="m-work">
                {facts.founded}년부터, 프로젝트 {facts.projects}건
              </h2>
              <p className="t-body">소개로 이어진 프로젝트를 맡으며 성장해 왔습니다</p>
            </div>
            <Link className="lnk" href="/projects">
              수행 실적 모두 보기 <Arrow />
            </Link>
          </div>
        </div>
        <div className="cp-rails up" aria-label="프로젝트로 함께한 기관과 기업">
          {rails.map((names, index) => (
            <div key={index} className="cp-rail">
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1 || undefined}>
                  {names.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
        <div className="wrap">
          <dl className="cp-sectors up">
            {sectors.map((sector) => (
              <div key={sector}>
                <dt>{sector}</dt>
                <dd>
                  {countBy(sector)}
                  <small>건</small>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="m-sec" aria-labelledby="m-prism">
        <div className="wrap">
          <div className="m-head up">
            <div>
              <p className="t-tail">제품</p>
              <h2 className="t-title" id="m-prism">
                현장에서 배운 것으로 만든 제품, Prism
              </h2>
              <p className="t-body">하던 엑셀 양식 그대로 일하면, 그 일이 회사 데이터로 쌓입니다</p>
            </div>
            <Link className="lnk" href="/prism">
              Prism 직접 써 보기 <Arrow />
            </Link>
          </div>
          <div className="cp-screen up">
            <PrismReel />
          </div>
          <p className="shot-note">실제 제품 화면. 연습 파일, 지어낸 값</p>
          <div className="pans pans-4 up cp-four">
            <article className="pan">
              <h3 className="t-name hand">출처</h3>
              <p className="t-small">어디서 온 값인가</p>
            </article>
            <article className="pan">
              <h3 className="t-name hand">기준일</h3>
              <p className="t-small">언제의 값인가</p>
            </article>
            <article className="pan">
              <h3 className="t-name hand">버전</h3>
              <p className="t-small">몇 번째로 바뀐 값인가</p>
            </article>
            <article className="pan">
              <h3 className="t-name hand">판단</h3>
              <p className="t-small">누가 확인했는가</p>
            </article>
          </div>
        </div>
      </section>

      <section className="asks up" aria-labelledby="asks-title">
        <div className="wrap">
          <p className="t-tail">일하는 방식</p>
          <h2 className="t-title" id="asks-title">
            고객의 업무 안에서, 끝까지 해결합니다
          </h2>
          <div className="ask-grid">
            <div className="ask-item">
              <h3 className="t-ask">요구사항만 받아 적지 않습니다</h3>
              <p className="t-body">실제 업무에서 문제를 찾습니다</p>
            </div>
            <div className="ask-item">
              <h3 className="t-ask">정해진 범위에서 멈추지 않습니다</h3>
              <p className="t-body">업무가 풀릴 때까지 고칩니다</p>
            </div>
            <div className="ask-item">
              <h3 className="t-ask">납품하고 떠나지 않습니다</h3>
              <p className="t-body">쓰이고 자리 잡을 때까지 함께합니다</p>
            </div>
            <div className="ask-item">
              <h3 className="t-ask">고객의 데이터를 가져가지 않습니다</h3>
              <p className="t-body">데이터는 언제나 고객의 것입니다</p>
            </div>
          </div>
        </div>
      </section>

      <section className="m-sec" aria-labelledby="m-path">
        <div className="wrap">
          <div className="m-head up">
            <div>
              <p className="t-tail">걸어온 길</p>
              <h2 className="t-title" id="m-path">
                해마다 맡은 일이 다음 일을 불렀습니다
              </h2>
            </div>
            <Link className="lnk" href="/company">
              회사 연혁 보기 <Arrow />
            </Link>
          </div>
          <ol className="cp-path up">
            {[...years].reverse().map((year) => {
              const rows = projects.filter((item) => item.year === year);
              const marks = [...(milestones[year]?.last ?? []), ...(milestones[year]?.first ?? [])];
              return (
                <li key={year}>
                  <span className="flow-dot" aria-hidden="true" />
                  <span className="co-year">{year}</span>
                  <p className="cp-count">프로젝트 {rows.length}건</p>
                  <ul>
                    {marks.map((mark) => (
                      <li key={mark} className="hand">
                        {mark}
                      </li>
                    ))}
                    {rows.slice(0, 3 - marks.length).map((item) => (
                      <li key={item.title}>{item.title}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="m-cta" aria-labelledby="m-cta">
        <div className="wrap up">
          <h2 className="t-title" id="m-cta">
            업무 하나로 시작합니다
          </h2>
          <p className="t-body">
            만들 시스템이든, 지금 쓰는 양식 하나든 좋습니다. 함께 보고 다음을 정합니다
          </p>
          <div className="btns">
            <Link className="btn btn-main" href="/contact">
              문의하기
            </Link>{" "}
            <Link className="btn btn-line" href="/projects">
              수행 실적 보기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
