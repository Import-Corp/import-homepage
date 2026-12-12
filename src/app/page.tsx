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

const known = ["삼성SDS", "신한은행", "SK온", "KB손해보험", "삼성화재", "현대트랜시스"].filter(
  (name) => clients.includes(name),
);

const troubles = [
  "같은 숫자를 이 파일에서 저 파일로 다시 옮겨 적습니다",
  "어느 파일이 최신인지, 이 숫자를 누가 언제 넣었는지 알기 어렵습니다",
  "새 프로그램을 들여와도 익히기 어려워 다시 엑셀로 돌아갑니다",
  "필요한 것을 설명했는데, 만들어진 것은 생각과 다릅니다",
];

const works: { name: string; body: string; href: string; icon: React.ReactNode }[] = [
  {
    name: "회사 프로그램 만들기",
    body: "상담, 계약, 교육, 구매처럼 날마다 쓰는 프로그램을 새로 만들고, 쓰던 프로그램과 연결합니다",
    href: "/development",
    icon: (
      <>
        <rect x="14" y="20" width="68" height="48" rx="4" />
        <path d="M14 32h68M26 44h20M26 54h32M36 76h24M48 68v8" />
      </>
    ),
  },
  {
    name: "반복적인 일 줄이기",
    body: "옮겨 적기, 맞춰 보기, 모아서 정리하기처럼 손으로 반복하던 일을 AI가 대신 하게 합니다",
    href: "/service",
    icon: (
      <>
        <path d="M30 34a22 22 0 0 1 38-6M66 62a22 22 0 0 1-38 6" />
        <path d="M68 18v12H56M28 78V66h12" />
        <circle cx="48" cy="48" r="6" />
      </>
    ),
  },
  {
    name: "쓰던 문서 그대로 쓰기",
    body: "우리 제품 Prism은 쓰던 엑셀 파일을 그대로 엽니다. 숫자가 어디서 왔고 언제 바뀌었는지가 자동으로 남습니다",
    href: "/prism",
    icon: (
      <>
        <rect x="18" y="16" width="60" height="64" rx="4" />
        <path d="M18 32h60M18 48h60M18 64h60M38 16v64M58 16v64" />
        <rect x="38" y="48" width="20" height="16" className="ed-ico-on" />
      </>
    ),
  },
  {
    name: "만든 뒤에도 관리하기",
    body: "일이 바뀌면 프로그램도 따라 고치고, 문제가 생기면 바로 봅니다. 잘 쓰일 때까지 함께합니다",
    href: "/fde",
    icon: (
      <>
        <path d="M48 14 76 26v20c0 18-12 30-28 36-16-6-28-18-28-36V26Z" />
        <path d="m36 48 9 9 16-18" />
      </>
    ),
  },
];

const flow = [
  ["들어가서 봅니다", "일하는 자리 옆에서 무엇이 불편한지 찾습니다"],
  ["작게 만들어 써 봅니다", "며칠 안에 써 볼 수 있는 것부터 만듭니다"],
  ["보면서 고칩니다", "쓰는 모습을 보고 그 자리에서 고칩니다"],
  ["옆의 일로 넓힙니다", "한 가지가 풀리면 그 옆의 일로 넓혀 갑니다"],
  ["제품에 담습니다", "여러 곳에서 겪는 불편은 Prism에 담습니다"],
];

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
          <dl className="ed-facts">
            <div>
              <dt>설립</dt>
              <dd>{facts.founded}년</dd>
            </div>
            <div>
              <dt>프로젝트</dt>
              <dd>{facts.projects}건</dd>
            </div>
            <div>
              <dt>함께한 기관과 기업</dt>
              <dd>{facts.clients}곳</dd>
            </div>
            <div>
              <dt>일을 다시 맡긴 곳</dt>
              <dd>{facts.repeat}곳</dd>
            </div>
          </dl>
          <p className="ed-with">{known.join(", ")} 등과 일했습니다</p>
          <img
            src="/art/work-office.webp"
            alt="옛 그림처럼 차분하게 그린 서울의 사무실. 한 사람은 출력한 표를 펜으로 확인하고, 한 사람은 노트북으로 일하고, 한 사람은 책장 앞에서 자료를 읽고, 두 사람은 창가에서 이야기한다. 책상 위 프리즘을 지난 빛이 옅은 초록빛으로 표와 노트북에 닿는다"
            width={1536}
            height={864}
            fetchPriority="high"
          />
          <p className="ed-cap">
            사람들은 늘 하던 대로 종이와 노트북으로 일합니다. 달라진 것은 책상에 놓인 프리즘
            하나입니다
          </p>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-why">
        <div className="wrap">
          <h2 id="ed-why">일하는 방식을 바꾸라는 말이 가장 어렵습니다</h2>
          <div className="ed-body up">
            <p>
              새 프로그램을 들여오면 대개 일하는 방식부터 바꾸라고 합니다. 하지만 바쁜 사람에게 새로
              배울 시간은 없습니다. 그래서 좋은 프로그램도 쓰이지 않고, 불편은 그대로 남습니다
            </p>
            <h3 className="ed-sub">이런 불편에서 시작합니다</h3>
            <ul className="ed-points">
              {troubles.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-do">
        <div className="wrap">
          <h2 id="ed-do">그래서 임포트는 이런 일을 합니다</h2>
          <div className="ed-body up">
            <p>
              쓰던 문서와 일하던 순서는 그대로 둡니다. 그 위에 필요한 프로그램을 만들고, 반복적인
              일은 AI에게 맡깁니다
            </p>
            <div className="ed-cards">
              {works.map((work) => (
                <Link key={work.name} href={work.href} className="ed-card">
                  <h3>{work.name}</h3>
                  <svg viewBox="0 0 96 96" width={96} height={96} fill="none" aria-hidden="true">
                    {work.icon}
                  </svg>
                  <p>{work.body}</p>
                </Link>
              ))}
            </div>
          </div>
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
              alt="나란히 앉은 두 사람의 옆모습. 한 사람은 출력한 표에 펜으로 표시하고, 옆 사람은 턱을 괴고 지켜보며 프리즘을 들어 표 위에 옅은 초록빛을 비춘다"
              width={1536}
              height={864}
              loading="lazy"
            />
            <p className="ed-cap">
              표를 확인하는 사람은 고객이고, 옆에 앉아 지켜보는 사람이 임포트의 개발자입니다
            </p>
            <h3 className="ed-sub">이런 순서로 일합니다</h3>
            <ol className="ed-flow">
              {flow.map(([name, body], index) => (
                <li key={name}>
                  <span>{index + 1}</span>
                  <b>{name}</b>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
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
              많은 회사가 엑셀 파일을 주고받으며 일합니다. Prism에서는 쓰던 엑셀 파일 그대로 일해도,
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
