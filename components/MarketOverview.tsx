'use client'

import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const topMovers = [
  { symbol: 'BTC', name: 'Bitcoin', price: 90125.50, change: 2.45, volume: '2.4B' },
  { symbol: 'ETH', name: 'Ethereum', price: 3095.39, change: -1.23, volume: '1.2B' },
  { symbol: 'SOL', name: 'Solana', price: 180.23, change: 8.92, volume: '456M' },
  { symbol: 'BNB', name: 'BNB', price: 612.45, change: 5.67, volume: '567M' }
]

export default function MarketOverview() {
  return (
    <div className="bg-surface rounded-lg border border-border p-4 lg:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Market Overview</h2>
        <button className="text-sm text-primary hover:text-primary-hover">View All</button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {topMovers.map((coin, index) => (
          <div key={index} className="bg-background rounded-lg p-4 hover:bg-surface-hover transition-colors cursor-pointer">
            <div className="flex items-center justify-between mb-2">
              <div>
                <div className="text-sm font-semibold text-text-primary">{coin.symbol}</div>
                <div className="text-xs text-text-secondary">{coin.name}</div>
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                coin.change >= 0 ? 'text-success' : 'text-danger'
              }`}>
                {coin.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                <span>{coin.change >= 0 ? '+' : ''}{coin.change}%</span>
              </div>
            </div>
            <div className="text-lg font-bold text-text-primary mb-1">
              ${coin.price.toLocaleString()}
            </div>
            <div className="text-xs text-text-secondary">Vol: {coin.volume}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
