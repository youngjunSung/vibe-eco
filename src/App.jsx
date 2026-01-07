import React, { useState } from 'react'
import Header from './components/Header'
import PointSection from './components/PointSection'
import MenuGrid from './components/MenuGrid'
import ProductList from './components/ProductList'
import EventBanner from './components/EventBanner'
import TabMenu from './components/TabMenu'
import BottomNavigation from './components/BottomNavigation'

function App() {
  const [activeTab, setActiveTab] = useState('녹색생활실천')

  return (
    <div className="min-h-screen bg-[#F3F4F6] max-w-[375px] mx-auto relative">
      {/* Status Bar */}
      <div className="h-11 bg-white flex items-center justify-between px-4">
        <div className="text-[15px] font-semibold text-[#222222]">5:13</div>
        <div className="flex items-center gap-1">
          <div className="w-[17px] h-[12px] bg-[#222222] rounded-sm"></div>
          <div className="w-[16px] h-[11px] bg-[#222222] rounded-sm"></div>
          <div className="w-[24px] h-[13px] bg-[#222222] rounded-sm flex items-center justify-center">
            <span className="text-[10px] font-bold text-white">76</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <Header />

      {/* Tab Menu */}
      <TabMenu activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <div className="pb-20">
        {/* Point Section */}
        <PointSection />

        {/* Main Content Area */}
        <div className="bg-white rounded-t-[40px] pt-3">
          {/* Menu Grid */}
          <MenuGrid />

          {/* Product List */}
          <ProductList />

          {/* Event Banner */}
          <EventBanner />
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  )
}

export default App
