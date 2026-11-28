# 코드트리 정원의 큐레이션 노트

## ‘코드트리’라고 부르는 이유

별표가 꼭대기가 되고, 슬래시가 가지가 되고, 숫자가 모여 나무의 그림자를 만듭니다. 이호세는 이렇게 문자로 그린 트리를 **코드트리**라고 부릅니다. 정원의 이름과 작품 소개, 추가 요청에 같은 단어를 씁니다. 작가가 붙인 작품 제목과 작가 표기는 그대로 두어, 정원을 거쳐 원작을 만난 사람이 다시 그 작가를 찾을 수 있게 합니다.

정지화, 웹에서 움직이는 나무, 영상으로 기록된 나무를 수집합니다. 화면의 나무를 실제로 그리는 재료가 ASCII 기호·숫자·라틴 문자여야 합니다. 장면을 소개하는 한국어 자막이나 UI는 감상 맥락으로 봅니다. 등록된 카드의 미리보기는 정원이 원작의 특징을 새로 해석해 만든 문자 그림이며, 함께 붙인 원작 링크로 제작자가 구현한 움직임과 색을 볼 수 있습니다.

## 전시에 고른 외부 작품

| 작품 | 원작에서 확인한 ASCII 표현 | 확인한 코드 |
| --- | --- | --- |
| [Noite de Natal · ASCII](https://gustavocampelo.github.io/christmas-tree/) · Gustavo Campelo | 잎과 줄기, 장식의 위치와 밝기를 계산한 뒤 영문자·숫자·ASCII 기호를 격자에 찍습니다. 잎, 전구, 선물, 별이 순서대로 나타납니다. | [렌더러의 문자표와 그리기 과정](https://github.com/gustavocampelo/christmas-tree/blob/main/src/engine/renderer.ts) |
| [ASCII Christmas Tree](https://raypan891108.github.io/ChristmasTree/) · raypan891108 | 회전하는 나무 표면의 밝기를 점·콜론·별표·골뱅이 등으로 바꿉니다. 징글벨과 전구가 같은 박자를 따르며 인사를 담은 링크를 만들 수 있습니다. | [원작 HTML의 문자 출력과 음악 처리](https://github.com/raypan891108/ChristmasTree/blob/main/index.html) |

## 2026년 11월의 조사 자료

다음 자료에서는 작품을 발견하고 소개하는 방식과 짧은 영상의 연출을 살폈습니다. 첫 전시의 작품 목록은 [README](../README.md)에 있습니다.

| 자료 | 확인한 장면 또는 구조 | 정원에 반영한 점 |
| --- | --- | --- |
| [메타모아](https://metamoa.com/) | 공간을 목록에서 찾고, 짧은 소개를 읽은 뒤 원래 사이트로 들어갈 수 있습니다. 독자가 새 공간을 등록하는 경로도 따로 있습니다. | 작품을 소개하는 도감과 원작 감상 동선을 연결했습니다. 링크만 가진 발견자와 컴포넌트를 보내는 제작자에게 각자의 기여 경로를 열었습니다. |
| [트렌드어워드 663호](https://maily.so/trendaword/posts/8do7pgyyogq) | 11월 24일 뉴스레터는 ‘코딩 트리’라는 표현을 사용했습니다. @korean_founders_pov의 인스타그램 캡처에서 트리와 코드를 확인할 수 있습니다. 뉴스레터가 연결한 [@ongoyo.objet의 릴스](https://www.instagram.com/ongoyo.objet/reel/DftWDiBth13/) 대표 화면과 캡션에서는 일월오봉도를 소재로 삼은 트리를 확인했습니다. | 작가가 밝힌 모티프와 ASCII 재료를 각각 확인합니다. |
| [Gustavo Campelo의 Noite de Natal · ASCII 제작 기록](https://github.com/gustavocampelo/christmas-tree) | 제작자가 관찰한 [@999.2006.01.19의 ASCII 트리 릴스](https://www.instagram.com/reel/DfmBvgUNizn/)를 밝히고, 문자로 나뭇잎과 장식이 나타나 회전하는 자신의 구현을 공개했습니다. | 트리를 구성한 문자, 조립되는 순서, 회전처럼 한 줄 안에 담을 수 있는 관찰점을 카드 소개에 씁니다. |
| [나태킴의 제작기](https://natekeem.com/posts/ascii-art-animation-prompt-reverse-engineering/) | 자바스크립트로 3단 트리 문자를 회전 투영하고 화면 아래에 코드를 표시합니다. | 그림과 구현 코드가 한 화면에 놓이는 연출을 조사했습니다. |
| [키뎀의 제작기](https://kidem.kr/make/deokkyu-wish-tree) | 일곱 돌이 흩어져 나무가 되고 불빛과 소원 문장이 나타납니다. | 작품의 변화를 한 장면으로 소개하는 방식을 살펴봤습니다. |

두 원본 릴스의 공개 대표 화면과 캡션을 직접 확인하고 뉴스레터 캡처와 제작자 기록을 대조했습니다. @999.2006.01.19의 대표 화면에는 초록 가지와 금색 별, 선물과 파이썬 코드가 함께 보입니다. 전체 릴스의 연속 재생은 확인하지 못했습니다. 피드 노출량이나 조회 수를 수록 기준으로 삼지 않습니다.

## 원작의 출처를 남기는 방법

호세의 두 첫 작품은 각각 [CODE TREE / 2027 저장소](https://github.com/hslcrb/trees)와 [Must Have Love 저장소](https://github.com/hslcrb/must-have-love-ascii)에서 제목·제작 방식과 공개처를 확인했습니다. 웹 작품에는 제작자가 연결한 홈페이지를, 영상에는 실제 파일을 제공하는 공개 릴리스를 연결합니다. 외부 작가의 작품도 작가의 홈페이지와 제작기를 우선합니다. 페이지 하단이나 계정 소개만으로 작가를 확인하기 어렵다면 추천 이슈에 확인 근거를 남겨 주세요.
