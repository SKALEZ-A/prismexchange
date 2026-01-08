'use client'

import React, { useState } from 'react'
import Sidebar from '../Sidebar'
import Header from '../Header'
import { Search, Star, TrendingUp, TrendingDown } from 'lucide-react'

const marketTabs = ['Favorites', 'Hot', 'Gainers', 'Losers', 'New Listing', '24h Volume']
const marketCategories = ['All', 'USDT', 'BTC', 'ETH', 'BNB']

const marketData = [
  { pair: 'BTC/USDT', name: 'Bitcoin', icon: '₿', price: 90125.50, change24h: 2.45, high24h: 91200.00, low24h: 88500.00, volume24h: 2456789000, isFavorite: true },
  { pair: 'ETH/USDT', name: 'Ethereum', icon: '💎', price: 3095.39, change24h: -1.23, high24h: 3150.00, low24h: 3050.00, volume24h: 1234567000, isFavorite: true },
  { pair: 'BNB/USDT', name: 'BNB', icon: '🟡', price: 612.45, change24h: 5.67, high24h: 620.00, low24h: 580.00, volume24h: 567890000, isFavorite: false },
  { pair: 'SOL/USDT', name: 'Solana', icon: '🟣', price: 145.23, change24h: 8.92, high24h: 148.00, low24h: 133.00, volume24h: 456789000, isFavorite: false },
  { pair: 'ADA/USDT', name: 'Cardano', icon: '🔵', price: 0.6234, change24h: -2.15, high24h: 0.6450, low24h: 0.6100, volume24h: 234567000, isFavorite: false },
  { pair: 'XRP/USDT', name: 'Ripple', icon: '⚪', price: 0.5678, change24h: 3.45, high24h: 0.5800, low24h: 0.5500, volume24h: 345678000, isFavorite: false },
  { pair: 'DOGE/USDT', name: 'Dogecoin', icon: '🐕', price: 0.0823, change24h: -0.89, high24h: 0.0850, low24h: 0.0810, volume24h: 123456000, isFavorite: false },
  { pair: 'MATIC/USDT', name: 'Polygon', icon: '🟣', price: 0.9234, change24h: 4.23, high24h: 0.9500, low24h: 0.8900, volume24h: 198765000, isFavorite: false },
]

export default function MarketsPage() {
  const [activeTab, setActiveTab] = useState('Favorites')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredMarkets = marketData.filter(market => {
    const matchesSearch = market.pair.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         market.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesTab = activeTab === 'Favorites' ? market.isFavorite : true
    return matchesSearch && matchesTab
  })

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h1 className="text-2xl md:text-3xl font-bold text-text-primary">Markets</h1>
              <div className="relative max-w-md w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={18} />
                <input
                  type="text"
                  placeholder="Search markets"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="bg-surface rounded-lg border border-border overflow-hidden">
              <div className="flex items-center gap-4 md:gap-6 px-4 md:px-6 py-3 border-b border-border overflow-x-auto">
                {marketTabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-sm whitespace-nowrap pb-2 transition-colors relative ${
                      activeTab === tab
                        ? 'text-primary font-medium'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                    )}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 px-4 md:px-6 py-3 border-b border-border overflow-x-auto">
                {marketCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-1.5 rounded text-sm whitespace-nowrap transition-colors ${
                      selectedCategory === category
                        ? 'bg-primary text-background'
                        : 'bg-background text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-surface-hover">
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-text-secondary w-12"></th>
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-text-secondary">Pair</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary">Last Price</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary">24h Change</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary hidden md:table-cell">24h High</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary hidden md:table-cell">24h Low</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary hidden lg:table-cell">24h Volume</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMarkets.map((market, index) => (
                      <tr key={index} className="border-b border-border hover:bg-surface-hover transition-colors">
                        <td className="px-4 md:px-6 py-4">
                          <button className="p-1 hover:bg-surface rounded transition-colors">
                            <Star 
                              size={16} 
                              className={market.isFavorite ? 'fill-primary text-primary' : 'text-text-secondary'} 
                            />
                          </button>
                        </td>
                        <td className="px-4 md:px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center text-lg flex-shrink-0">
                              {market.icon}
                            </div>
                            <div>
                              <div className="text-sm font-medium text-text-primary">{market.pair}</div>
                              <div className="text-xs text-text-secondary hidden sm:block">{market.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right">
                          <div className="text-sm font-medium text-text-primary">
                            ${market.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right">
                          <div className={`flex items-center justify-end gap-1 text-sm font-medium ${
                            market.change24h >= 0 ? 'text-success' : 'text-danger'
                          }`}>
                            {market.change24h >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                            <span>{market.change24h >= 0 ? '+' : ''}{market.change24h.toFixed(2)}%</span>
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right hidden md:table-cell">
                          <div className="text-sm text-text-secondary">
                            ${market.high24h.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right hidden md:table-cell">
                          <div className="text-sm text-text-secondary">
                            ${market.low24h.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right hidden lg:table-cell">
                          <div className="text-sm text-text-secondary">
                            ${(market.volume24h / 1000000).toFixed(2)}M
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right">
                          <button className="text-sm text-primary hover:text-primary-hover font-medium">
                            Trade
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredMarkets.length === 0 && (
                <div className="py-12 text-center">
                  <div className="text-text-secondary mb-2">No markets found</div>
                  <div className="text-sm text-text-secondary">Try adjusting your search or filters</div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
