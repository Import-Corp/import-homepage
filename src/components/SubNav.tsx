import Link from "next/link";

const groups = {
  work: {
    label: "하는 일 안의 화면",
    links: [
      ["일하는 방식", "/fde"],
      ["회사 프로그램 만들기", "/development"],
      ["반복적인 일 줄이기", "/service"],
      ["활용 사례", "/use-cases"],
      ["시작하는 순서", "/process"],
    ],
  },
  prism: {
    label: "Prism 안의 화면",
    links: [
      ["Prism", "/prism"],
      ["핵심 기술", "/technology"],
      ["물류 재고 영상", "/logistics"],
      ["이커머스 재고 영상", "/ecommerce"],
    ],
  },
};

// 같은 묶음의 화면을 오가는 작은 메뉴
export default function SubNav({
  group,
  current,
}: {
  group: keyof typeof groups;
  current?: string;
}) {
  return (
    <nav className="subnav" aria-label={groups[group].label}>
      {groups[group].links.map(([label, href]) => (
        <Link key={href} href={href} aria-current={href === current ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
