import React from 'react'
import iconPoint from '../assets/images/icon-point-3x.png'
import iconCalendar from '../assets/images/icon-calendar-3x.png'
import iconMap from '../assets/images/icon-map-3x.png'
import iconGuide from '../assets/images/icon-guide-3x.png'
import iconSearch from '../assets/images/icon-search-3x.png'

function MenuGrid() {
  const menuItems = [
    {
      id: 1,
      icon: 'point',
      label: '적립 현황',
      hasBadge: false,
      image: iconPoint,
    },
    {
      id: 2,
      icon: 'calendar',
      label: '실적 달력',
      hasBadge: true,
      badgeText: '10회 실천할 때마다 쿠폰 지급!',
      image: iconCalendar,
    },
    {
      id: 3,
      icon: 'map',
      label: '매장 찾기',
      hasBadge: false,
      image: iconMap,
    },
    {
      id: 4,
      icon: 'guide',
      label: '적립 가이드',
      hasBadge: false,
      image: iconGuide,
    },
    {
      id: 5,
      icon: 'search',
      label: '보유 앱조회',
      hasBadge: false,
      image: iconSearch,
    },
  ]

  const getIcon = (item) => {
    return (
      <img 
        src={item.image} 
        alt={item.label}
        className="w-12 h-12 object-contain"
      />
    )
  }

  return (
    <div className="px-6 py-5">
      <div className="flex flex-col gap-[18px]">
        {/* First Row */}
        <div className="flex justify-between gap-[19px]">
          {menuItems.slice(0, 2).map((item) => (
            <button
              key={item.id}
              className="flex-1 bg-[#F5F5F5] rounded-[24px] flex flex-col items-center justify-center gap-1 px-8 py-6 relative"
            >
              {getIcon(item)}
              <span className="text-[14px] font-semibold text-[#222222] text-center">
                {item.label}
              </span>
              {item.hasBadge && (
                <div className="absolute -top-2.5 left-1/2 transform -translate-x-1/2">
                  <div className="bg-[#FFD400] rounded-full px-2.5 py-1">
                    <span className="text-[10px] font-semibold text-[#222222] whitespace-nowrap">
                      {item.badgeText}
                    </span>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Second Row */}
        <div className="flex gap-[17px]">
          {menuItems.slice(2).map((item) => (
            <button
              key={item.id}
              className="flex-1 bg-[#F5F5F5] rounded-[24px] flex flex-col items-center justify-center gap-1 px-1 py-6"
            >
              {getIcon(item)}
              <span className="text-[14px] font-semibold text-[#222222] text-center">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MenuGrid

