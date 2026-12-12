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
            <p className="t-tail">수행 실적</p>
            <h1 className="t-title">
              {facts.founded}년부터, 프로젝트 {facts.projects}건
            </h1>
            <p className="t-body">소개로 이어진 프로젝트를 맡으며 성장해 왔습니다</p>
          </div>
          <ProjectList />
          <div className="btns pj-act">
            <Link className="btn btn-main" href="/contact">
              문의하기
            </Link>{" "}
            <Link className="btn btn-line" href="/si">
              시스템 통합 보기
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
