# 에코레터 에코혜택모아

Vite + React + Tailwind CSS 프로젝트

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 미리보기
npm run preview
```

## 이미지 리소스 추출 방법

Figma에서 이미지를 3배수 PNG로 추출하는 방법:

1. Figma에서 원하는 프레임/컴포넌트 선택
2. 오른쪽 패널의 '내보내기' 섹션에서:
   - 배율을 **3x**로 설정
   - 포맷을 **PNG**로 선택
3. '내보내기' 버튼 클릭
4. 추출된 이미지를 `assets/images` 폴더에 저장
   - 파일명 예시: `hero@3x.png`, `card-image@3x.png` 등

## 이미지 사용 방법

### 방법 1: 직접 import (권장)

```jsx
import heroImage from '@assets/images/hero@3x.png'

function Component() {
  return <img src={heroImage} alt="Hero" />
}
```

### 방법 2: 상대 경로 import

```jsx
import heroImage from '../../assets/images/hero@3x.png'
```

### 방법 3: getImagePath 헬퍼 사용

```jsx
import { getImagePath } from '../utils/imageHelper'

const imagePath = getImagePath('hero@3x.png')
```

## 프로젝트 구조

```
├── assets/
│   └── images/          # 이미지 리소스 (3x PNG)
├── src/
│   ├── components/      # React 컴포넌트
│   ├── utils/          # 유틸리티 함수
│   ├── App.jsx         # 메인 앱 컴포넌트
│   ├── main.jsx        # 진입점
│   └── index.css       # Tailwind CSS
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Figma 이미지 추출 가이드

자세한 이미지 추출 가이드는 `FIGMA_IMAGES_GUIDE.md` 파일을 참고하세요.

### 주요 추출 대상 이미지

1. **Main Graphic** (노드 ID: `5180:8024`) → `main-graphic@3x.png`
2. **제품 이미지 3개** (노드 ID: `5180:8065`, `5180:8081`, `5180:8097`) → `product-01@3x.png`, `product-02@3x.png`, `product-03@3x.png`
3. **이벤트 배너 이미지** (노드 ID: `5180:8123`) → `event-banner@3x.png`

이미지를 추출한 후, 각 컴포넌트 파일의 주석을 해제하여 이미지를 적용하세요.

## 구현된 컴포넌트

- ✅ Header (알림 영역)
- ✅ PointSection (포인트 표시 및 배너)
- ✅ MenuGrid (메뉴 버튼 그리드)
- ✅ ProductList (제품 리스트)
- ✅ EventBanner (이벤트 배너)
- ✅ TabMenu (탭 메뉴)
- ✅ BottomNavigation (하단 네비게이션)

## 기술 스택

- **Vite** - 빠른 개발 환경
- **React** - UI 라이브러리
- **Tailwind CSS** - 유틸리티 기반 CSS 프레임워크
