import React from 'react'
import mainGraphic from '../assets/images/main-graphic-3x.png'

function PointSection() {
  return (
    <div className="px-0 pb-5">
      {/* Point Display */}
      <div className="px-6 flex items-center justify-between mb-5">
        <div className="flex flex-col gap-2">
          <div className="text-[48px] font-extrabold text-[#222222] leading-none" style={{ fontFamily: 'Baloo 2' }}>
            61,950p
          </div>
        </div>
        {/* Main Graphic */}
        <img src={mainGraphic} alt="Main Graphic" className="w-[120px] h-[128px] object-contain" />
      </div>

      {/* Banner */}
      <div className="px-6">
        <div className="bg-[#0EBE6B] rounded-[24px] px-6 py-4 flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <div className="text-[14px] font-semibold text-white leading-[1.4]">
              일상 속 작은 실천
            </div>
            <div className="text-[14px] font-semibold text-white leading-[1.4]">
              녹색생활실천으로 포인트 쌓자!
            </div>
          </div>
          <button className="bg-[#03301B] text-white text-[12px] font-bold px-[10px] py-[10px] rounded-full whitespace-nowrap">
            목표설정
          </button>
        </div>
      </div>
    </div>
  )
}

export default PointSection

