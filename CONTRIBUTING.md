# 코드트리 정원에 작품 심기

이호세는 문자로 그린 트리 작품을 **코드트리**라고 부릅니다. 별표 하나를 꼭대기에 얹은 정지화도, 수천 개의 기호가 도는 입체 영상도 이 정원에 어울려요. 작품 속 문자가 가지와 줄기의 형태를 이루는지 살펴봐 주세요.

## 발견한 작품을 이슈로 추천하기

1. [코드트리 추가 요청](https://github.com/hslcrb/codetree-garden/issues/new?template=tree.yml)을 엽니다.
2. 작품명과 만든 사람, 원작을 볼 수 있는 주소를 적습니다. 인스타그램 작품은 해당 게시물이나 릴스의 주소를 붙여 주세요.
3. 마음에 든 장면 한 가지를 적어 제출합니다. 운영자가 원작을 확인하고 소개 카드와 미리보기를 연결합니다.

## 내 컴포넌트와 소개 카드를 PR로 등록하기

저장소를 포크한 뒤 로컬에서 `npm ci`, `npm run dev`를 실행합니다. `src/trees/` 아래에 작품 폴더와 `index.jsx` 한 개를 만듭니다. Vite가 하위 폴더를 찾아 각 파일의 기본 내보내기를 갤러리에 등록합니다. 목록 파일은 자동으로 연결되며 카드 순서는 폴더 이름순입니다.

예를 들어 `src/trees/paper-pine/index.jsx`에 다음을 붙이면 작은 소나무가 카드에 나타납니다. 예제 주소와 이름은 본인의 원작 정보로 바꿔 주세요.

```jsx
import React from 'react'

function PaperPine() {
  const rows = ['   *', '  /o\\', ' /+o+\\', '/o+++o\\', '   |']
  return (
    <pre role="img" aria-label="별과 둥근 장식이 달린 작은 소나무">
      {rows.join('\n')}
    </pre>
  )
}

export default {
  id: 'paper-pine',
  title: '종이 소나무',
  author: '솔',
  description: '종이를 접듯 슬래시 두 개로 가지를 펼친 작은 소나무.',
  medium: '웹',
  technology: 'React',
  website: 'https://example.com/paper-pine',
  Preview: PaperPine,
}
```

| 카드 항목 | 적을 내용 |
| --- | --- |
| `id` | 다른 작품과 겹치지 않는 영문 소문자·숫자·하이픈 식별자. 공개 뒤에도 같은 작품에 같은 값을 써 주세요. |
| `title`, `author`, `description` | 원작 제목, 작가의 공개 이름, 소개 한두 문장 |
| `medium`, `website` | `웹` 또는 `영상`, 원작을 감상하는 HTTP(S) 주소 |
| `Preview` | 카드 안에 들어갈 ASCII 미리보기 함수 컴포넌트 |
| `authorHandle`, `technology`, `year`, `source` | 확인한 공개 계정(@ 포함), 제작 언어·기법, 발표 연도(숫자), 원본 코드나 제작기 주소. 확인한 항목만 적습니다. |

직접 그린 ASCII 장면을 올리거나, 사용이 허용된 원작 프레임에 출처를 붙여 주세요. 원작이 영상이어도 카드에서는 대표 장면 하나로 충분합니다. 애니메이션을 넣는 경우 모션 감소 설정에서 정지 화면으로도 같은 트리를 볼 수 있게 해 주세요.

로컬에서 추가된 카드를 확인하고 원작 버튼을 열어봅니다. `node --test tests/catalog.test.mjs`로 등록 규칙을 검사하고 `npm run build`로 정적 사이트를 빌드합니다. 작업 브랜치를 포크에 올린 뒤 [새 풀 리퀘스트](https://github.com/hslcrb/codetree-garden/compare)를 열어 미리보기 출처와 원작 주소를 적습니다. PR이 반영되고 사이트가 배포되면 새 카드가 전시장에 나타납니다.
