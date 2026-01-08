'use client'

import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import UserProfile from './UserProfile'
import BalanceCard from './BalanceCard'
import MarketsTable from './MarketsTable'
import TradingStats from './TradingStats'
import MarketOverview from './MarketOverview'
import QuickTrade from './QuickTrade'
import RecentActivity from './RecentActivity'
import Announcements from './Announcements'

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 lg:ml-0">
          <UserProfile />
          
          <div className="mt-4 lg:mt-6">
            <TradingStats />
          </div>
          
          <div className="mt-4 lg:mt-6">
            <BalanceCard />
          </div>
          
          <div className="mt-4 lg:mt-6">
            <MarketOverview />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mt-4 lg:mt-6">
            <div className="lg:col-span-2 space-y-4 lg:space-y-6">
              <RecentActivity />
              <MarketsTable />
            </div>
            <div className="space-y-4 lg:space-y-6">
              <QuickTrade />
              <Announcements />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
