import React from 'react'
import product01 from '../assets/images/product-01-3x.png'
import product02 from '../assets/images/product-02-3x.png'
import product03 from '../assets/images/product-03-3x.png'

function ProductList() {
  const products = [
    {
      id: 1,
      name: '제품명 및 용량 영역',
      price: '00,000원',
      image: product01,
    },
    {
      id: 2,
      name: '제품명 및 용량 영역 일이삼사오육칠팔구십',
      price: '00,000원',
      image: product02,
    },
    {
      id: 3,
      name: '제품명 및 용량 영역 일이삼사오육칠팔구십',
      price: '00,000원',
      image: product03,
    },
  ]

  return (
    <div className="px-3 py-5">
      {/* Title */}
      <div className="flex items-center justify-between mb-5 px-3">
        <h2 className="text-[18px] font-semibold text-[#222222]">
          지구를 생각한 제품
        </h2>
        <button className="w-6 h-6 flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 18L15 12L9 6" stroke="#222222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Product Grid */}
      <div className="flex gap-3">
        {products.map((product) => (
          <div key={product.id} className="flex-1 min-w-0">
            <div className="flex flex-col gap-3">
              {/* Product Image */}
              {product.image ? (
                <img src={product.image} alt={product.name} className="w-full aspect-square object-cover rounded-lg bg-[#EEEEEE]" />
              ) : (
                <div className="w-full aspect-square bg-[#EEEEEE] rounded-lg flex items-center justify-center">
                  <span className="text-gray-400 text-xs text-center px-2">
                    제품 이미지
                  </span>
                </div>
              )}

              {/* Product Info */}
              <div className="flex flex-col gap-2 px-2">
                <h3 className="text-[14px] font-medium text-[#424242] leading-[1.4] line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-[16px] font-semibold text-[#222222]">
                  {product.price}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList

