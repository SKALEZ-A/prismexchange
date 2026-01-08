'use client'

import React, { useState } from 'react'
import Sidebar from '../Sidebar'
import Header from '../Header'
import { Search, Download, Upload, History, Eye, EyeOff } from 'lucide-react'

const assets = [
  { coin: 'BTC', name: 'Bitcoin', icon: '₿', balance: 0.00000855, usdValue: 0.77, available: 0.00000855, inOrder: 0, btcValue: 0.00000855 },
  { coin: 'USDC', name: 'USD Coin', icon: '🔵', balance: 0.49986598, usdValue: 0.50, available: 0.49986598, inOrder: 0, btcValue: 0.00000855 },
  { coin: 'FDUSD', name: 'First Digital USD', icon: '⬛', balance: 0.20, usdValue: 0.20, available: 0.20, inOrder: 0, btcValue: 0.00000343 },
  { coin: 'ETH', name: 'Ethereum', icon: '💎', balance: 0.00002055, usdValue: 0.06, available: 0.00002055, inOrder: 0, btcValue: 0.00000103 },
]

export default function AssetsPage() {
  const [hideSmallBalances, setHideSmallBalances] = useState(false)
  const [showBalances, setShowBalances] = useState(true)

  const totalBalance = assets.reduce((sum, asset) => sum + asset.usdValue, 0)

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h1 className="text-2xl md:text-3xl font-bold text-text-primary">Spot Assets</h1>
              <div className="flex flex-wrap items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-hover border border-border rounded text-sm transition-colors">
                  <Download size={16} />
                  <span className="hidden sm:inline">Deposit</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-hover border border-border rounded text-sm transition-colors">
                  <Upload size={16} />
                  <span className="hidden sm:inline">Withdraw</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-hover border border-border rounded text-sm transition-colors">
                  <History size={16} />
                  <span className="hidden sm:inline">History</span>
                </button>
              </div>
            </div>

            <div className="bg-surface rounded-lg border border-border p-4 md:p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm text-text-secondary">Estimated Balance</h2>
                <button 
                  onClick={() => setShowBalances(!showBalances)}
                  className="p-2 hover:bg-surface-hover rounded transition-colors"
                >
                  {showBalances ? <Eye size={18} className="text-text-secondary" /> : <EyeOff size={18} className="text-text-secondary" />}
                </button>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-text-primary mb-2">
                {showBalances ? `$${totalBalance.toFixed(2)}` : '****'}
              </div>
              <div className="text-sm text-text-secondary">
                ≈ {showBalances ? `${(totalBalance / 90000).toFixed(8)} BTC` : '****'}
              </div>
            </div>

            <div className="bg-surface rounded-lg border border-border overflow-hidden">
              <div className="p-4 md:p-6 border-b border-border">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={18} />
                    <input
                      type="text"
                      placeholder="Search coin"
                      className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setHideSmallBalances(!hideSmallBalances)}
                      className={`px-4 py-2 rounded text-sm transition-colors ${
                        hideSmallBalances 
                          ? 'bg-primary text-background' 
                          : 'bg-background border border-border text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Hide Small Balances
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-surface-hover">
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-text-secondary">Coin</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary">Total Balance</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary hidden md:table-cell">Available</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary hidden lg:table-cell">In Order</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary hidden lg:table-cell">BTC Value</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assets.map((asset, index) => (
                      <tr key={index} className="border-b border-border hover:bg-surface-hover transition-colors">
                        <td className="px-4 md:px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center text-lg flex-shrink-0">
                              {asset.icon}
                            </div>
                            <div>
                              <div className="text-sm font-medium text-text-primary">{asset.coin}</div>
                              <div className="text-xs text-text-secondary hidden sm:block">{asset.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right">
                          <div className="text-sm text-text-primary">{showBalances ? asset.balance : '****'}</div>
                          <div className="text-xs text-text-secondary">{showBalances ? `$${asset.usdValue.toFixed(2)}` : '****'}</div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right hidden md:table-cell">
                          <div className="text-sm text-text-primary">{showBalances ? asset.available : '****'}</div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right hidden lg:table-cell">
                          <div className="text-sm text-text-primary">{showBalances ? asset.inOrder : '****'}</div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right hidden lg:table-cell">
                          <div className="text-sm text-text-primary">{showBalances ? asset.btcValue.toFixed(8) : '****'}</div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button className="text-sm text-primary hover:text-primary-hover font-medium">
                              Trade
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
