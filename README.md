# 코드트리 정원

[공개 정원 방문하기](https://codetree-garden.pages.dev/)

이호세가 문자로 그린 나무를 부르는 이름, **코드트리**. 코드트리 정원은 웹에서 직접 돌려 볼 수 있는 나무와 영상 속에서 자라는 나무를 함께 수집하는 ASCII 아트 도감입니다. 각 소개 카드에서 작가와 작품을 살펴보고 원작으로 이동할 수 있습니다.

## 첫 전시

| 작품 | 만든 사람 | 원작 |
| --- | --- | --- |
| CODE TREE / 2027 | 이호세 | [웹 작품](https://trees.rhee.life/) |
| Must Have Love | 이호세 | [무음 단편 영상 릴리스](https://github.com/hslcrb/must-have-love-ascii/releases/tag/v1.0.0) |
| Noite de Natal · ASCII | Gustavo Campelo | [눈 내리는 회전 트리](https://gustavocampelo.github.io/christmas-tree/) |
| ASCII Christmas Tree | raypan891108 | [소리와 인사가 담긴 트리](https://raypan891108.github.io/ChristmasTree/) |

## 작품을 심는 두 가지 방법

공식 기여 방식은 GitHub Issue와 Pull Request입니다. 첫 공개 시점에는 원격 GitHub 저장소의 개설과 접수가 대기 중입니다. 그동안 아래 자료로 추천 내용을 작성하거나 코드를 준비할 수 있습니다.

- **이슈로 추천하기** — 작품명, 작가, 원작 주소와 추천 장면을 적습니다. 저장소 개설 뒤 Issue 양식을 통해 제출합니다. [작품 추천 양식 받기](https://codetree-garden.pages.dev/downloads/tree-request.md)
- **PR로 직접 심기** — 작품 폴더에 ASCII 미리보기 컴포넌트와 소개 카드 정보를 함께 담습니다. 저장소 개설 뒤 브랜치에서 PR을 엽니다. [소스 ZIP 받기](https://codetree-garden.pages.dev/downloads/codetree-garden.zip) · [기여 안내](CONTRIBUTING.md)

명칭의 의미와 작품 선정 근거는 [큐레이션 노트](docs/curation.md)에 기록합니다.

## 내 컴퓨터에서 실행하기

Node.js 22.12 이상을 기준으로 합니다.

```sh
npm ci
npm run dev
```

브라우저에서 터미널이 알려 주는 개발 서버 주소를 엽니다. 작품 데이터와 미리보기는 `src/trees/<작품 폴더>/index.jsx`에 둡니다. 구성요소를 추가하면 홈페이지 목록과 작품별 공유 페이지가 함께 생성됩니다.

## 검사와 배포

```sh
npm test
npm run build
npm run preview
```

React와 Vite로 생성한 `dist/`를 정적 호스팅에 올립니다. 작품 주소는 `works/<id>/`이며, 각 폴더에 독립적인 `index.html`이 있어 링크를 바로 열거나 새로고침할 수 있습니다. 작품 페이지에는 검색·공유용 제목, 작가, 설명과 자바스크립트를 끈 방문자를 위한 원작 링크가 담깁니다.

배포 환경의 `SITE_URL`에 실제 공개 웹주소를 설정한 뒤 다시 빌드하면 절대 주소를 쓰는 공유 이미지와 대표 URL, `sitemap.xml`, `robots.txt`가 생성됩니다. 하위 경로에 배포할 때는 그 경로까지 포함합니다.


### Cloudflare Pages의 공개 정원에 배포하기

이 사이트는 Cloudflare Pages의 `codetree-garden` 직접 업로드 프로젝트를 사용합니다. 첫 공개처럼 GitHub 접수 준비 중인 버전은 다음과 같이 빌드합니다.

```sh
VITE_GITHUB_PENDING=1 SITE_URL=https://codetree-garden.pages.dev/ npm run build
```

이 빌드는 추천 양식과 프로젝트 ZIP을 `dist/downloads/`에 생성합니다. 깨끗한 Git 체크아웃에서 빌드하면 ZIP 안에 복제 가능한 `codetree-garden.bundle`도 담깁니다. 압축을 푼 폴더에서 `git clone codetree-garden.bundle garden-checkout`으로 같은 커밋을 복원할 수 있습니다. 프로젝트에 배포 권한이 있는 Cloudflare 계정으로 다음 명령을 실행합니다.

```sh
npx wrangler pages deploy dist --project-name codetree-garden --branch main
```

`hslcrb/codetree-garden` 저장소를 열고 소스와 Issue 양식, PR 안내를 기본 브랜치에 반영한 뒤에는 아래 빌드로 GitHub 접수 링크를 활성화합니다. 같은 직접 업로드 명령으로 새 버전을 게시합니다.

```sh
SITE_URL=https://codetree-garden.pages.dev/ npm run build
```
