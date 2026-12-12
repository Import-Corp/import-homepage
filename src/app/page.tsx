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
          <p>
            임포트는 회사에서 쓰는 업무 프로그램을 만들고, 엑셀 문서 일을 덜어 주는 Prism을 만듭니다
          </p>
          <img
            src="/art/hero.webp"
            alt="밖에서 흘러 들어온 가는 실과 구슬이, 그대로 놓인 표 문서의 칸마다 내려앉는 모습"
            width={1536}
            height={864}
            fetchPriority="high"
          />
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
              alt="그대로 놓인 표 문서의 칸에서 실이 올라와, 구슬들이 서로 이어진 그물을 이룬 모습"
              width={1400}
              height={1068}
              loading="lazy"
            />
            <p className="ed-note">문서는 그대로 두고, 칸에 적힌 값들이 서로 이어집니다</p>
            <More href="/company">회사 소개 보기</More>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-biz">
        <div className="wrap">
          <h2 id="ed-biz">세 가지 일을 합니다</h2>
          <div className="ed-body up">
            <p>
              상담부터 개발, 연구까지 한 회사 안에서 합니다. 고객의 일터에서 프로그램을 만들며 배운
              것을 제품으로 남깁니다
            </p>
            <img
              src="/art/si.webp"
              alt="아래부터 돌 받침, 점과 선이 이어진 유리판, 표 문서, 구슬이 놓인 유리판이 차례로 떠 있고 가는 실이 층 사이를 잇는 모습"
              width={1400}
              height={788}
              loading="lazy"
            />
            <p className="ed-note">
              아래부터 업무 시스템, 이어진 데이터, 문서, 그 위에서 일을 돕는 AI. 층마다 서로
              이어집니다
            </p>
            <div className="ed-item">
              <h3>업무 시스템 개발</h3>
              <p>
                은행과 보험사, 공공기관, 제조 회사가 날마다 쓰는 업무 프로그램을 만들고, 만든 뒤에도
                맡아서 돌봅니다
              </p>
              <More href="/si">업무 시스템 개발 보기</More>
            </div>
            <div className="ed-item">
              <h3>AI와 데이터</h3>
              <p>
                연구소에서 AI와 데이터를 다루는 도구를 만듭니다. 쓰던 문서와 하던 순서는 그대로
                두고, 되풀이하는 일을 덜어 드립니다
              </p>
              <More href="/service">업무 자동화 보기</More>
            </div>
            <div className="ed-item">
              <h3>Prism</h3>
              <p>
                엑셀 양식을 그대로 열어 쓰는 문서 도구입니다. 쓰는 순간, 문서가 회사 데이터가 됩니다
              </p>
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
              한 번 일한 고객의 소개로 다음 일을 맡으며 자라 왔습니다. 구성원 {facts.members}명이
              기관과 기업 {facts.clients}곳의 일을 했습니다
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
            <More href="/projects">해 온 일 모두 보기</More>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-prism">
        <div className="wrap">
          <h2 id="ed-prism">일터에서 배운 것으로 만든 제품, Prism</h2>
          <div className="ed-body up">
            <p>
              하던 엑셀 양식 그대로 일하면, 그 일이 회사 데이터로 쌓입니다. 값마다 어디서 왔는지,
              언제 값인지, 몇 번 바뀌었는지, 누가 확인했는지가 남습니다
            </p>
            <PrismReel />
            <p className="ed-note">실제 제품 화면. 연습 파일, 지어낸 값</p>
            <More href="/prism">Prism 직접 써 보기</More>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-way">
        <div className="wrap">
          <h2 id="ed-way">고객의 일 안에서, 끝까지 풉니다</h2>
          <div className="ed-body up">
            <dl className="ed-rows ed-says">
              <div>
                <dt>해 달라는 것만 받아 적지 않습니다</dt>
                <dd>실제로 일하는 모습에서 문제를 찾습니다</dd>
              </div>
              <div>
                <dt>정해진 범위에서 멈추지 않습니다</dt>
                <dd>일이 풀릴 때까지 고칩니다</dd>
              </div>
              <div>
                <dt>넘겨 드리고 떠나지 않습니다</dt>
                <dd>잘 쓰일 때까지 함께합니다</dd>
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
            <h2 id="ed-cta">일 하나로 시작합니다</h2>
            <Link className="btn btn-line" href="/contact">
              문의하기
            </Link>
          </div>
          <div className="ed-body">
            <p>새로 만들 프로그램이든, 지금 쓰는 양식 하나든 좋습니다. 함께 보고 다음을 정합니다</p>
          </div>
        </div>
      </section>
    </>
  );
}
