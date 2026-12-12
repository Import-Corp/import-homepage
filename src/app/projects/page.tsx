import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import ProjectList from "@/components/ProjectList";
import { facts } from "@/data/projects";

export const metadata = pageMetadata("/projects");

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("/projects")} />
      <section className="page">
        <div className="wrap">
          <div className="page-head">
            <p className="t-tail">해 온 일</p>
            <h1 className="t-title">
              {facts.founded}년부터, 프로젝트 {facts.projects}건
            </h1>
            <p className="t-body">
              기관과 기업 {facts.clients}곳의 일을 했고, 그 가운데 {facts.repeat}곳은 일을 다시
              맡겼습니다. 계약 기간은 2026년 12월 기준입니다
            </p>
          </div>
          <ProjectList />
          <div className="btns pj-act">
            <Link className="btn btn-main" href="/contact">
              문의하기
            </Link>{" "}
            <Link className="btn btn-line" href="/development">
              회사 프로그램 만들기 보기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
