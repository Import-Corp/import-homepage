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
          <h1 id="hero-title">일하던 방식 그대로, 일은 더 쉽게</h1>
          <p>
            임포트는 은행, 공공기관, 기업이 날마다 쓰는 프로그램을 만드는 회사입니다. 엑셀로 하던
            일을 AI가 도와주는 제품 Prism도 만듭니다
          </p>
          <img
            src="/art/hero.webp"
            alt="밖에서 흘러 들어온 데이터 줄기가 표 화면의 칸마다 이어지고, 닿은 칸이 초록으로 켜진 모습"
            width={1536}
            height={864}
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-name">
        <div className="wrap">
          <h2 id="ed-name">임포트(import)는 들여온다는 뜻입니다</h2>
          <div className="ed-body up">
            <p>
              AI 같은 새 기술은 좋아 보여도, 막상 쓰려면 일하는 방식을 통째로 바꿔야 할 때가
              많습니다. 우리는 반대로 합니다. 쓰던 엑셀 파일과 일하던 순서는 그대로 두고, 그 안에 새
              기술을 넣어 드립니다. 새로 배울 것이 없으니 바로 쓸 수 있습니다
            </p>
            <img
              src="/art/name.webp"
              alt="표 화면의 칸에서 선이 올라와, 위에 떠 있는 점과 카드가 서로 이어진 모습"
              width={1400}
              height={933}
              loading="lazy"
            />
            <p className="ed-note">
              쓰던 표는 그대로입니다. 표에 적힌 숫자들이 서로 이어져 한눈에 보입니다
            </p>
            <More href="/company">회사 소개 보기</More>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-biz">
        <div className="wrap">
          <h2 id="ed-biz">세 가지 일을 합니다</h2>
          <div className="ed-body up">
            <p>
              무엇이 필요한지 듣는 일부터 만드는 일, 새 기술을 연구하는 일까지 우리 직원이 직접
              합니다. 고객 회사에서 일하며 알게 된 불편을 모아 우리 제품을 만듭니다
            </p>
            <img
              src="/art/layers.webp"
              alt="아래부터 시스템 판, 점과 선이 이어진 판, 표 화면, AI 도우미가 놓인 판이 차례로 떠 있고 선이 판 사이를 연결한 모습"
              width={1400}
              height={788}
              loading="lazy"
            />
            <p className="ed-note">
              맨 아래부터 회사 프로그램, 서로 이어진 정보, 엑셀 같은 문서, 일을 돕는 AI입니다
            </p>
            <div className="ed-item">
              <h3>회사 프로그램 만들기</h3>
              <p>
                개발자가 고객 회사에 들어가 함께 일하며, 은행과 보험사, 공공기관, 제조 회사가 날마다
                쓰는 프로그램을 만듭니다. 다 만든 뒤에도 문제없이 돌아가도록 계속 관리합니다
              </p>
              <More href="/development">만든 프로그램 보기</More>
            </div>
            <div className="ed-item">
              <h3>반복적인 일 줄이기</h3>
              <p>
                사람이 손으로 옮겨 적고 하나하나 맞춰 보던 일을 AI가 대신하게 만듭니다. 쓰던 문서와
                일하던 순서는 바꾸지 않습니다
              </p>
              <More href="/service">일 줄이는 방법 보기</More>
            </div>
            <div className="ed-item">
              <h3>Prism</h3>
              <p>
                엑셀 파일을 그대로 열어 쓰는 우리 제품입니다. 평소처럼 칸을 채우면 그 내용이 회사
                기록으로 쌓여서, 나중에 찾거나 모아 보기 쉽습니다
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
              한 번 함께 일한 고객이 다른 고객을 소개해 주어 여기까지 왔습니다. 직원 {facts.members}
              명이 기관과 기업 {facts.clients}곳의 일을 했습니다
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
          <h2 id="ed-prism">고객 회사에서 본 불편으로 만든 제품, Prism</h2>
          <div className="ed-body up">
            <p>
              많은 회사가 엑셀 파일을 주고받으며 일합니다. 그러다 보면 어느 파일이 최신인지, 이
              숫자를 누가 언제 넣었는지 알기 어렵습니다. Prism에서는 쓰던 엑셀 양식 그대로 일해도,
              숫자마다 어디서 왔는지, 언제 바뀌었는지, 누가 확인했는지가 저절로 남습니다
            </p>
            <PrismReel />
            <p className="ed-note">
              실제 제품 화면입니다. 보이는 숫자는 연습용으로 지어낸 것입니다
            </p>
            <More href="/prism">Prism 직접 써 보기</More>
          </div>
        </div>
      </section>

      <section className="ed" aria-labelledby="ed-way">
        <div className="wrap">
          <h2 id="ed-way">이렇게 일합니다</h2>
          <div className="ed-body up">
            <dl className="ed-rows ed-says">
              <div>
                <dt>해 달라는 것만 받아 적지 않습니다</dt>
                <dd>실제로 일하는 모습을 보고 무엇이 불편한지 찾습니다</dd>
              </div>
              <div>
                <dt>정해진 만큼만 하고 멈추지 않습니다</dt>
                <dd>불편이 없어질 때까지 고칩니다</dd>
              </div>
              <div>
                <dt>만들어 드리고 떠나지 않습니다</dt>
                <dd>잘 쓰일 때까지 함께합니다</dd>
              </div>
              <div>
                <dt>고객의 자료를 가져가지 않습니다</dt>
                <dd>자료는 언제나 고객의 것입니다</dd>
              </div>
            </dl>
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
