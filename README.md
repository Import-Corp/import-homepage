# Import Homepage

(주)임포트 회사 홈페이지. Next.js(App Router), TypeScript.

Node.js 20.9 이상이 필요하다.

```bash
npm install
npm run dev
```

## 빌드와 실행

```bash
cp .env.example .env.local
npm ci
npm run build
npm start
```

## 배포 전 설정

`.env.example`의 값을 배포 환경에 넣고 **빌드한다.** 빌드할 때 HTML에 들어가므로, 값을 바꾸면 다시 빌드해야 한다.

| 이름                       | 내용                                                            |
| -------------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`     | 실제 주소. 대표 주소, 사이트맵, 공유 그림에 쓰인다. 없으면 Vercel에서는 프로젝트의 운영 주소를 쓰고, 다른 곳에서는 빌드가 멈춘다 |
| `GOOGLE_SITE_VERIFICATION` | 구글 서치 콘솔 확인 값                                          |
| `NAVER_SITE_VERIFICATION`  | 네이버 서치어드바이저 확인 값                                   |
| `NEXT_PUBLIC_GA_ID`        | 구글 애널리틱스(GA4) 측정 ID(`G-`로 시작). 없으면 통계를 보내지 않는다 |
| `NEXT_PUBLIC_INQUIRY_URL`  | 문의서를 보낼 주소. 없으면 `https://workspace.import.town/api/inbox/inquiry`(Prism 문의함) |

배포한 뒤 두 곳에 `/sitemap.xml`을 제출한다.

## 화면 제목과 설명

`src/lib/site.ts`의 `pages`에서 고친다. 수행 실적과 회사 연혁, 홈의 숫자(프로젝트 수, 함께한 곳 수, 구성원 수)는 모두 `src/data/projects.ts` 한 곳에서 나온다. 프로젝트를 한 줄 더하면 홈, 회사 소개, 시스템 통합, 수행 실적 화면이 함께 바뀐다. 고객 사례는 아직 없고(`src/data/cases.ts`), 개인정보처리방침은 초안이라 `noindex`로 검색에서 뺐다. 내용을 확정하면 `noindex`를 지운다.
