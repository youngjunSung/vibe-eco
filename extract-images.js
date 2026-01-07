/**
 * Figma 이미지 추출 가이드 스크립트
 * 
 * 이 스크립트는 Figma에서 이미지를 추출하는 방법을 안내합니다.
 * 실제 이미지 추출은 Figma UI에서 수동으로 해야 합니다.
 */

const imageNodes = [
  {
    nodeId: '5180:8024',
    fileName: 'main-graphic@3x.png',
    description: 'Main Graphic - 포인트 영역 오른쪽 그래픽'
  },
  {
    nodeId: '5180:8065',
    fileName: 'product-01@3x.png',
    description: '제품 이미지 1'
  },
  {
    nodeId: '5180:8081',
    fileName: 'product-02@3x.png',
    description: '제품 이미지 2'
  },
  {
    nodeId: '5180:8097',
    fileName: 'product-03@3x.png',
    description: '제품 이미지 3'
  },
  {
    nodeId: '5180:8123',
    fileName: 'event-banner@3x.png',
    description: '이벤트 배너 이미지'
  }
]

console.log('Figma 이미지 추출 가이드')
console.log('========================\n')
console.log('Figma 파일: https://www.figma.com/design/YFGk6uizYiVJ3aHwLUJt3s\n')
console.log('추출할 이미지 목록:\n')

imageNodes.forEach((img, index) => {
  console.log(`${index + 1}. ${img.fileName}`)
  console.log(`   노드 ID: ${img.nodeId}`)
  console.log(`   설명: ${img.description}`)
  console.log('')
})

console.log('추출 방법:')
console.log('1. Figma에서 해당 노드 선택')
console.log('2. 오른쪽 패널 > 내보내기')
console.log('3. 배율: 3x, 포맷: PNG 선택')
console.log('4. 내보내기 버튼 클릭')
console.log('5. src/assets/images 폴더에 저장')
console.log('6. 파일명을 위의 목록에 맞게 변경')

