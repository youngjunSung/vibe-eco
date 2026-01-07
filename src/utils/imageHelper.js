/**
 * 이미지 import 헬퍼 함수
 * assets/images 폴더의 이미지를 쉽게 사용할 수 있도록 도와줍니다.
 */

/**
 * 이미지 경로를 반환하는 함수
 * @param {string} imageName - 이미지 파일명 (확장자 포함, 예: 'hero@3x.png')
 * @returns {string} 이미지 경로
 */
export const getImagePath = (imageName) => {
  return new URL(`../../assets/images/${imageName}`, import.meta.url).href
}

/**
 * 이미지를 동적으로 import하는 함수
 * @param {string} imageName - 이미지 파일명
 * @returns {Promise} 이미지 모듈
 */
export const importImage = async (imageName) => {
  try {
    return await import(`../../assets/images/${imageName}`)
  } catch (error) {
    console.error(`이미지를 불러올 수 없습니다: ${imageName}`, error)
    return null
  }
}

