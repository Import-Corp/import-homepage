import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PrismReel from "@/components/PrismReel";
import { clients, countBy, facts, sectors } from "@/data/projects";

export const metadata = pageMetadata("/");

function More({ href, children }: { href: string; children: string }) {
  return (
    <Link className="ed-more" href={href}>
      {children}
      <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="ed-hero" aria-labelledby="hero-title">
        <div className="wrap">
          <h1 id="hero-title">새 기술을, 하던 일 안으로 들여옵니다</h1>
          <p>임포트는 금융, 공공, 제조의 업무 시스템을 만들고, 문서 업무 제품 Prism을 만듭니다</p>
          <img src="/art/hero.webp" alt="" width={1536} height={864} fetchPriority="high" />
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-name">
        <div className="wrap">
          <h2 id="ed-name">이름이 곧 하는 일입니다</h2>
          <div className="ed-body up">
            <p>
              import는 밖에 있는 것을 안으로 들여온다는 뜻입니다. 우리는 새 기술을 고객이 하던 일
              안으로 들여옵니다. 쓰던 문서와 하던 순서는 그대로 둡니다. 그래야 새 기술이 일이 아니라
              도움이 됩니다
            </p>
            <img
              src="/art/name.webp"
              alt="빛나는 구슬 셋이 중괄호 안의 문서와 표 쪽으로 들어오는 그림"
              width={1200}
              height={900}
              loading="lazy"
            />
            <More href="/company">회사 소개 보기</More>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-biz">
        <div className="wrap">
          <h2 id="ed-biz">세 가지 일을 합니다</h2>
          <div className="ed-body up">
            <p>
              영업, 구축, 연구가 한 회사 안에서 이어집니다. 현장의 시스템을 만들며 배운 것을
              제품으로 남깁니다
            </p>
            <img src="/art/si.webp" alt="" width={1200} height={800} loading="lazy" />
            <div className="ed-item">
              <h3>시스템 통합</h3>
              <p>
                금융의 영업과 청약, 공공의 포털과 교육관리, 제조의 기준정보까지. 업무 시스템을
                만들고 운영합니다
              </p>
              <More href="/si">시스템 통합 보기</More>
            </div>
            <div className="ed-item">
              <h3>AI와 데이터 솔루션</h3>
              <p>
                연구소가 AI 솔루션과 데이터 솔루션을 개발합니다. 쓰던 문서와 하던 순서 위에서 업무를
                자동화합니다
              </p>
              <More href="/service">업무 자동화 보기</More>
            </div>
            <div className="ed-item">
              <h3>Prism</h3>
              <p>엑셀 양식 그대로 쓰는 워크스페이스 엔진. 쓰는 순간, 문서가 회사 데이터가 됩니다</p>
              <More href="/prism">Prism 보기</More>
            </div>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-work">
        <div className="wrap">
          <h2 id="ed-work">
            {facts.founded}년부터, 프로젝트 {facts.projects}건
          </h2>
          <div className="ed-body up">
            <p>
              소개로 이어진 프로젝트를 맡으며 성장해 왔습니다. 구성원 {facts.members}명이 기관과
              기업 {facts.clients}곳의 일을 했습니다
            </p>
            <dl className="ed-rows">
              {sectors.map((sector) => (
                <div key={sector}>
                  <dt>{sector}</dt>
                  <dd>{countBy(sector)}건</dd>
                </div>
              ))}
            </dl>
            <ul className="ed-names" aria-label="프로젝트로 함께한 기관과 기업">
              {clients.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <More href="/projects">수행 실적 모두 보기</More>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-prism">
        <div className="wrap">
          <h2 id="ed-prism">현장에서 배운 것으로 만든 제품, Prism</h2>
          <div className="ed-body up">
            <p>
              하던 엑셀 양식 그대로 일하면, 그 일이 회사 데이터로 쌓입니다. 값마다 출처와 기준일,
              버전, 판단이 남습니다
            </p>
            <PrismReel />
            <p className="ed-note">실제 제품 화면. 연습 파일, 지어낸 값</p>
            <More href="/prism">Prism 직접 써 보기</More>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-way">
        <div className="wrap">
          <h2 id="ed-way">고객의 업무 안에서, 끝까지 해결합니다</h2>
          <div className="ed-body up">
            <dl className="ed-rows ed-says">
              <div>
                <dt>요구사항만 받아 적지 않습니다</dt>
                <dd>실제 업무에서 문제를 찾습니다</dd>
              </div>
              <div>
                <dt>정해진 범위에서 멈추지 않습니다</dt>
                <dd>업무가 풀릴 때까지 고칩니다</dd>
              </div>
              <div>
                <dt>납품하고 떠나지 않습니다</dt>
                <dd>쓰이고 자리 잡을 때까지 함께합니다</dd>
              </div>
              <div>
                <dt>고객의 데이터를 가져가지 않습니다</dt>
                <dd>데이터는 언제나 고객의 것입니다</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="ed ed-cta" aria-labelledby="ed-cta">
        <div className="wrap">
          <div className="ed-cta-head">
            <h2 id="ed-cta">업무 하나로 시작합니다</h2>
            <Link className="btn btn-line" href="/contact">
              문의하기
            </Link>
          </div>
          <div className="ed-body">
            <p>만들 시스템이든, 지금 쓰는 양식 하나든 좋습니다. 함께 보고 다음을 정합니다</p>
          </div>
        </div>
      </section>
    </>
  );
}
