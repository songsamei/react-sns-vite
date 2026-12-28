# React SNS 샘플 (Vite + MUI)

기존 CRA SNS 실습 프로젝트를 Vite 기반으로 옮긴 UI 전용 프로젝트입니다.
JavaScript와 JSX를 사용하므로 TypeScript 설정은 필요하지 않습니다.

## 1. 실행 방법

Node.js 22.12 이상(22 또는 24 LTS)을 권장합니다.
Vite 7의 실행 조건에 해당하는 Node.js 20.19 이상도 사용할 수 있습니다.

압축을 풀고 `react-sns-vite` 폴더를 VS Code에서 연 뒤, 터미널에서 다음 명령어를 실행하세요.

```bash
npm install
npm run dev
```

터미널에 표시되는 주소(기본값은 http://localhost:5173)를 브라우저에서 열면 됩니다.

배포용 파일이 필요한 경우:

```bash
npm run build
npm run preview
```

빌드 결과는 `dist` 폴더에 생성됩니다. 배포 시에는 React Router의 각 주소로 직접 접근할 때도 index.html이 반환되도록 정적 서버를 설정해야 합니다.

## 2. 화면 확인

| 주소 | 컴포넌트 | 화면 |
| --- | --- | --- |
| / | Login.jsx | 로그인 |
| /join | Join.jsx | 회원가입 |
| /feed | Feed.jsx | 피드 및 게시물 상세 모달 |
| /register | Register.jsx | 게시물 등록 |
| /mypage | MyPage.jsx | 마이페이지 |

로그인 기능을 구현하지 않았으므로 피드 화면은 브라우저 주소창에
http://localhost:5173/feed 를 입력하여 확인하세요.

## 3. 변경 사항

- CRA(react-scripts) 제거, Vite 7 + React 19 + MUI 7 + React Router 7 조합으로 전환
- index.html을 프로젝트 최상위로 이동하고 src/main.jsx를 진입점으로 지정
- JSX가 있는 .js 파일을 .jsx로 변경
- 자동 JSX 변환을 사용하므로 불필요한 React 기본 import 제거
- MUI Grid2와 기존 Grid item/xs/sm/md 속성을 Grid size 방식으로 통일
- 클릭하는 메뉴를 ListItemButton으로 수정
- 기존에 잘못 연결된 회원가입 화면의 로그인 주소(/login)를 /로 수정
- MUI Stack, Box, sx 속성 등을 활용해 화면 간 여백과 스타일을 정리
- 작은 화면에서 메뉴는 아이콘 형태로 축소하고 상세 모달은 세로형으로 배치
- CRA 초기 테스트와 로고, Web Vitals, 사용하지 않는 CSS 제거
- 샘플 게시물 12개와 이미지 중심의 반응형 카드 목록 구성
- 소스 코드 내 주석 제거

## 4. 직접 구현할 기능

이 프로젝트는 UI 실습을 위한 시작 코드입니다.

- 로그인, 회원가입, 게시물 등록, 댓글 추가 버튼에는 처리 함수가 없습니다.
- TextField나 Select의 입력값을 useState와 연결하지 않았습니다.
- 파일은 브라우저의 기본 파일 선택 UI로만 고를 수 있으며 파일 저장, 업로드, 미리보기 로직은 없습니다.
- 서버 통신, 인증, 검증, DB 연동 및 전역 상태 관리는 포함하지 않습니다.
- Feed.jsx에는 게시물 상세 모달을 열고 닫는 UI 동작을 위해서만 useState를 남겼습니다.
- 화면에 표시되는 샘플 데이터는 실제 서버 데이터가 아닙니다.
- 샘플 사진은 public/images에 포함하여 개발 서버에서 바로 확인할 수 있습니다. 피드 목록의 이미지는 브라우저의 lazy loading을 사용합니다.
- 피드 데이터에 게시물을 추가하면 같은 카드가 자동으로 배치됩니다.

## 5. 프로젝트 구조

```text
react-sns-vite/
├── public/
│   └── images/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    └── components/
        ├── Login.jsx
        ├── Join.jsx
        ├── Menu.jsx
        ├── Feed.jsx
        ├── Register.jsx
        └── MyPage.jsx
```

## 6. 샘플 이미지 출처

기존 프로젝트의 두 이미지 및 Material UI Image List 예제에 소개된 Unsplash 사진을 사용했습니다.
이미지는 예시 데이터이며 실제 서비스 게시물이 아닙니다.

- https://mui.com/material-ui/react-image-list/
- https://unsplash.com/license

| 파일 | 이미지 원본 |
| --- | --- |
| breakfast.jpg | https://images.unsplash.com/photo-1551963831-b3b1ca40c98e |
| city.jpg | https://images.unsplash.com/photo-1521747116042-5a810fda9664 |
| burger.jpg | https://images.unsplash.com/photo-1551782450-a2132b4ba21d |
| camera.jpg | https://images.unsplash.com/photo-1522770179533-24471fcdba45 |
| coffee.jpg | https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c |
| hats.jpg | https://images.unsplash.com/photo-1533827432537-70133748f5c8 |
| honey.jpg | https://images.unsplash.com/photo-1558642452-9d2a7deb7f62 |
| basketball.jpg | https://images.unsplash.com/photo-1516802273409-68526ee1bdd6 |
| fern.jpg | https://images.unsplash.com/photo-1518756131217-31eb79b20e8f |
| mushrooms.jpg | https://images.unsplash.com/photo-1597645587822-e99fa5d45d25 |
| tomato.jpg | https://images.unsplash.com/photo-1567306301408-9b74779a11af |
| bike.jpg | https://images.unsplash.com/photo-1485965120184-e220f721d03e |

## 7. 검증 결과

- Node.js 24.24.0에서 Vite 빌드 성공
- PC 및 모바일 화면에서 12개 카드 렌더링과 로컬 이미지 로딩 확인
- 모든 페이지 이동, 상세 모달, 카테고리 선택 및 파일 선택 UI 확인
- 390px 화면에서 가로 넘침 없음
- 브라우저 테스트 중 React 런타임 오류 및 콘솔 경고 없음
- Vite의 JS 청크 크기 경고(500kB 초과)는 기존과 동일하게 남아 있습니다.
