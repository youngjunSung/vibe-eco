import React from 'react'

function Header() {
  return (
    <div className="px-6 pt-5 pb-0 flex items-center justify-between">
      {/* Info Banner */}
      <div className="flex items-center gap-2 bg-white rounded-xl px-[14px] py-[10px] flex-1">
        <div className="w-6 h-6 flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#0EBE6B" strokeWidth="1" fill="none"/>
            <path d="M12 8V12M12 16H12.01" stroke="#0EBE6B" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <span className="text-[14px] font-bold text-[#222222]">
          에코레터 이렇게 이용해 보세요!
        </span>
      </div>

      {/* Notification Button */}
      <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center ml-2.5">
        <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
          <path d="M9 2C5.686 2 3 4.686 3 8V13L1 15V16H17V15L15 13V8C15 4.686 12.314 2 9 2Z" stroke="#222222" strokeWidth="0.5" fill="none"/>
        </svg>
      </button>
    </div>
  )
}

export default Header

