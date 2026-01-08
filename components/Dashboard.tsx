'use client'

import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import UserProfile from './UserProfile'
import BalanceCard from './BalanceCard'
import MarketsTable from './MarketsTable'

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-6">
          <UserProfile />
          
          <div className="mt-6">
            <BalanceCard />
          </div>
          
          <div className="mt-6">
            <MarketsTable />
          </div>
        </main>
      </div>
    </div>
  )
}
