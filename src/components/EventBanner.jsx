import React from 'react'
import eventBanner from '../assets/images/event-banner-3x.png'

function EventBanner() {
  return (
    <div className="px-3 py-5">
      {/* Title */}
      <div className="flex items-center justify-between mb-5 px-3">
        <h2 className="text-[18px] font-semibold text-[#222222]">
          에코레터가 드리는 혜택
        </h2>
        <div className="flex gap-1">
          <div className="w-3 h-1 bg-[#222222] rounded-full"></div>
          <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
        </div>
      </div>

      {/* Banner */}
      <div className="bg-[#308D58] rounded-[24px] flex items-center justify-between px-6 py-6">
        <div className="flex flex-col gap-1">
          <div className="text-[16px] font-semibold text-white leading-[1.32]">
            생활 속 탄소중립 실천하고
          </div>
          <div className="text-[16px] font-bold text-[#2BFFB2] leading-[1.32]">
            스타벅스 커피 쿠폰 받기
          </div>
        </div>
        {/* Event Image */}
        <img src={eventBanner} alt="Event" className="w-[100px] h-full object-contain flex-shrink-0" />
      </div>
    </div>
  )
}

export default EventBanner

