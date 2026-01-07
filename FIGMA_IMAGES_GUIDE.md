# Figma 이미지 추출 가이드

다음 이미지들을 Figma에서 3배수 PNG로 추출하여 `assets/images` 폴더에 저장하세요.

## 추출할 이미지 목록

### 1. Main Graphic (메인 그래픽)
- **노드 ID**: `5180:8024`
- **컴포넌트**: Main Graphic > Graphic 01
- **파일명**: `main-graphic@3x.png`
- **위치**: 포인트 영역 오른쪽

### 2. 제품 이미지들 (Product Images)
- **노드 ID**: 
  - `5180:8065` (첫 번째 제품)
  - `5180:8081` (두 번째 제품)
  - `5180:8097` (세 번째 제품)
- **파일명**: 
  - `product-01@3x.png`
  - `product-02@3x.png`
  - `product-03@3x.png`

### 3. 이벤트 배너 이미지
- **노드 ID**: `5180:8123`
- **파일명**: `event-banner@3x.png`
- **위치**: "에코레터가 드리는 혜택" 배너 내부

### 4. 아이콘들 (선택사항 - 현재는 SVG로 대체)
다음 아이콘들을 PNG로 추출하려면:
- `5180:8034` - ic48_point (적립 현황)
- `5180:8038` - ic48_calendar (실적 달력)
- `5180:8048` - ic48_map (매장 찾기)
- `5180:8052` - ic48_guide (적립 가이드)
- `5180:8056` - ic48_search (보유 앱조회)

## 추출 방법

1. Figma에서 해당 노드를 선택
2. 오른쪽 패널의 "내보내기" 섹션으로 이동
3. 설정:
   - 배율: **3x** 선택
   - 포맷: **PNG** 선택
4. "내보내기" 버튼 클릭
5. 저장된 파일을 `src/assets/images` 폴더로 이동
6. 파일명을 위의 가이드에 맞게 변경

## 이미지 사용 방법

이미지를 추출한 후, 컴포넌트에서 다음과 같이 사용하세요:

```jsx
// PointSection.jsx
import mainGraphic from '../assets/images/main-graphic@3x.png'

<img src={mainGraphic} alt="Main Graphic" className="w-[120px] h-[128px]" />

// ProductList.jsx
import product01 from '../assets/images/product-01@3x.png'
import product02 from '../assets/images/product-02@3x.png'
import product03 from '../assets/images/product-03@3x.png'

// EventBanner.jsx
import eventBanner from '../assets/images/event-banner@3x.png'
```

