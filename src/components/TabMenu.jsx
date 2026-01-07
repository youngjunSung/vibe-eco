import React from 'react'

function TabMenu({ activeTab, setActiveTab }) {
  const tabs = ['녹색생활실천', '에너지/건물', '자동차']

  return (
    <div className="px-6 flex items-center gap-4">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-0 py-2.5 text-[18px] font-bold ${
            activeTab === tab
              ? 'text-[#111213] border-b-2 border-[#222222]'
              : 'text-[#9E9E9E]'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

export default TabMenu

