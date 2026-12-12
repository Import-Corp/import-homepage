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
            <p className="t-body">한 번 일한 고객의 소개로 다음 일을 맡으며 자라 왔습니다</p>
          </div>
          <ProjectList />
          <div className="btns pj-act">
            <Link className="btn btn-main" href="/contact">
              문의하기
            </Link>{" "}
            <Link className="btn btn-line" href="/si">
              업무 시스템 개발 보기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
