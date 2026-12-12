import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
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
          <h1 id="hero-title">일하던 방식 그대로, 일은 더 쉽게</h1>
          <p>
            임포트의 개발자는 고객 회사 안에 들어가 함께 일합니다. 날마다 쓰는 프로그램을 만들고,
            반복적인 일을 AI로 줄입니다
          </p>
          <img
            src="/art/work-desk.webp"
            alt="옛 그림 속 사무원이 늘 하던 대로 장부를 쓰고, 책상 위 프리즘을 지난 빛이 초록빛 표로 떠올라 옆의 장부들과 이어진 모습"
            width={1536}
            height={864}
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-way">
        <div className="wrap">
          <h2 id="ed-way">고객이 일하는 곳에 들어가서 만듭니다</h2>
          <div className="ed-body up">
            <p>
              필요한 것을 말로 다 설명하기는 어렵습니다. 그래서 우리는 묻는 대신 옆에서 봅니다.
              불편한 일 하나를 골라 며칠 안에 써 볼 수 있는 것을 만들고, 쓰는 모습을 보며 고칩니다.
              이렇게 일하는 개발자를 FDE(Forward Deployed Engineer)라고 부릅니다
            </p>
            <img
              src="/art/work-side.webp"
              alt="옛 그림 속에서 한 사람은 장부를 쓰고, 다른 한 사람은 바로 옆에 앉아 프리즘을 들어 장부에 초록빛을 비추는 모습"
              width={1536}
              height={864}
              loading="lazy"
            />
            <dl className="ed-rows ed-says" style={{ marginTop: 56 }}>
              <div>
                <dt>해 달라는 것만 받아 적지 않습니다</dt>
                <dd>일하는 모습을 보고 무엇이 불편한지 찾습니다</dd>
              </div>
              <div>
                <dt>정해진 만큼만 하고 멈추지 않습니다</dt>
                <dd>불편이 없어질 때까지 고칩니다</dd>
              </div>
              <div>
                <dt>만들어 드리고 떠나지 않습니다</dt>
                <dd>잘 쓰일 때까지 함께합니다</dd>
              </div>
            </dl>
            <More href="/fde">일하는 방식 자세히 보기</More>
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
              직원 {facts.members}명이 기관과 기업 {facts.clients}곳의 일을 했습니다. 그 가운데{" "}
              {facts.repeat}곳은 일을 다시 맡겼고, {facts.founded}년 3월에 시작한 계약이 지금도
              이어지고 있습니다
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
            <More href="/projects">해 온 일과 계약 기간 모두 보기</More>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-prism">
        <div className="wrap">
          <h2 id="ed-prism">고객 회사에서 본 불편으로 만든 제품, Prism</h2>
          <div className="ed-body up">
            <p>
              많은 회사가 엑셀 파일을 주고받으며 일합니다. 그러다 보면 어느 파일이 최신인지, 이
              숫자를 누가 언제 넣었는지 알기 어렵습니다. Prism에서는 쓰던 엑셀 파일 그대로 일해도,
              숫자마다 어디서 왔는지, 언제 바뀌었는지, 누가 확인했는지가 자동으로 남습니다
            </p>
            <Link href="/prism" className="ed-shot">
              <img
                src="/art/prism-screen.webp"
                alt="Prism 화면. 회사 프로그램에서 받은 펀드 여덟 개의 금액 표가 열려 있다"
                width={1976}
                height={1092}
                loading="lazy"
              />
            </Link>
            <p className="ed-note">
              실제 제품 화면입니다. 보이는 숫자는 연습용으로 지어낸 것입니다
            </p>
            <More href="/prism">Prism이 움직이는 모습 보기</More>
          </div>
        </div>
      </section>

      <section className="ed ed-cta" aria-labelledby="ed-cta">
        <div className="wrap">
          <div className="ed-cta-head">
            <h2 id="ed-cta">작은 일 하나부터 시작합니다</h2>
            <Link className="btn btn-line" href="/contact">
              문의하기
            </Link>
          </div>
          <div className="ed-body">
            <p>
              새로 만들 프로그램이든, 지금 쓰는 엑셀 파일 하나든 좋습니다. 먼저 함께 살펴보고 다음을
              정합니다
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
