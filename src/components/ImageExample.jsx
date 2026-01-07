import React from 'react'

/**
 * 이미지 사용 예시 컴포넌트
 * 
 * Figma에서 추출한 3x PNG 이미지를 사용하는 방법:
 * 
 * 방법 1: 직접 import
 * import heroImage from '@assets/images/hero@3x.png'
 * 
 * 방법 2: 동적 import (필요시)
 * const image = await import('@assets/images/hero@3x.png')
 * 
 * 방법 3: public 폴더 사용 (선택사항)
 * <img src="/images/hero@3x.png" alt="Hero" />
 */
function ImageExample({ imagePath, alt = "이미지" }) {
  return (
    <div className="relative w-full">
      {imagePath ? (
        <img 
          src={imagePath} 
          alt={alt}
          className="w-full h-auto object-cover rounded-lg"
        />
      ) : (
        <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
          <span className="text-gray-400 text-sm">
            이미지를 추가하세요: {alt}
          </span>
        </div>
      )}
    </div>
  )
}

export default ImageExample
