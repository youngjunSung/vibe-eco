import React from 'react'

function BottomNavigation() {
  const navItems = [
    { id: 1, icon: 'home', label: '홈', active: true },
    { id: 2, icon: 'search', label: '보유앱조회', active: false },
    { id: 3, icon: 'location', label: '매장찾기', active: false },
    { id: 4, icon: 'point', label: '적립현황', active: false },
    { id: 5, icon: 'my', label: '마이', active: false },
  ]

  const getIcon = (iconName, isActive) => {
    const iconColor = isActive ? '#0EBE6B' : '#424242'
    const iconSize = 24

    switch (iconName) {
      case 'home':
        return (
          <div className="w-16 h-16 bg-[#0EBE6B] rounded-full flex items-center justify-center -mt-4 shadow-lg">
            <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none">
              <path d="M3 12L5 10M5 10L12 3L19 10M5 10V20C5 20.5523 5.44772 21 6 21H9M19 10L21 12M19 10V20C19 20.5523 18.5523 21 18 21H15M9 21C9.55228 21 10 20.5523 10 20V16C10 15.4477 10.4477 15 11 15H13C13.5523 15 14 15.4477 14 16V20C14 20.5523 14.4477 21 15 21M9 21H15" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )
      case 'search':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke={iconColor} strokeWidth="2"/>
            <path d="m21 21-4.35-4.35" stroke={iconColor} strokeWidth="2" strokeLinecap="round"/>
          </svg>
        )
      case 'location':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none">
            <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 5.02944 7.02944 1 12 1C16.9706 1 21 5.02944 21 10Z" stroke={iconColor} strokeWidth="2"/>
            <circle cx="12" cy="10" r="3" stroke={iconColor} strokeWidth="2"/>
          </svg>
        )
      case 'point':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )
      case 'my':
        return (
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none">
            <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="7" r="4" stroke={iconColor} strokeWidth="2"/>
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-[375px] bg-white rounded-t-[24px] shadow-[0px_-4px_10px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between px-5 pt-3.5 pb-5">
        {navItems.map((item) => (
          <button
            key={item.id}
            className="flex flex-col items-center gap-1"
          >
            {getIcon(item.icon, item.active)}
            <span className={`text-[12px] font-semibold ${item.active ? 'text-[#0EBE6B]' : 'text-[#424242]'}`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default BottomNavigation

