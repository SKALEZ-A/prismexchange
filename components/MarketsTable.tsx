'use client'

import React, { useState } from 'react'
import { ChevronRight, Info } from 'lucide-react'

const tabs = ['Holding', 'Hot', 'New Listing', 'Favorite', 'Top Gainers', '24h Volume']

const marketData = [
  {
    coin: 'USDC',
    name: 'USDC',
    icon: '🔵',
    amount: 0.49986598,
    amountUSD: 0.50,
    price: 1.00,
    costPrice: '--',
    change24h: 0.06,
    changePositive: true,
  },
  {
    coin: 'FDUSD',
    name: 'First Digital USD',
    icon: '⬛',
    amount: 0.20,
    amountUSD: 0.20,
    price: 1.00,
    costPrice: '--',
    change24h: 0.02,
    changePositive: true,
  },
  {
    coin: 'ETH',
    name: 'Ethereum',
    icon: '💎',
    amount: 0.00002055,
    amountUSD: 0.06,
    price: 3095.39,
    costPrice: 2269.82,
    change24h: -3.67,
    changePositive: false,
  },
]

export default function MarketsTable() {
  const [activeTab, setActiveTab] = useState('Holding')

  return (
    <div className="bg-surface rounded-lg border border-border">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <h2 className="text-lg font-semibold text-text-primary">Markets</h2>
        <button className="flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary">
          <span>More</span>
          <ChevronRight size={16} />
        </button>
      </div>
      
      <div className="flex items-center gap-6 px-6 py-3 border-b border-border overflow-x-auto">
        {tabs.map((tab) => (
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
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-6 py-3 text-left">
                <button className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary">
                  <span>Coin</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </th>
              <th className="px-6 py-3 text-right">
                <button className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary ml-auto">
                  <span>Amount</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </th>
              <th className="px-6 py-3 text-right">
                <button className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary ml-auto">
                  <span>Coin Price / Cost Price</span>
                  <Info size={12} className="text-text-secondary" />
                </button>
              </th>
              <th className="px-6 py-3 text-right">
                <button className="flex items-center gap-1 text-xs text-text-secondary hover:text-text-primary ml-auto">
                  <span>24H Change</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                    <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </th>
              <th className="px-6 py-3 text-right">
                <span className="text-xs text-text-secondary">Trade</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {marketData.map((item, index) => (
              <tr
                key={index}
                className="border-b border-border hover:bg-surface-hover transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-surface-hover flex items-center justify-center text-lg">
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary">{item.coin}</div>
                      <div className="text-xs text-text-secondary">{item.name}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="text-sm text-text-primary">{item.amount}</div>
                  <div className="text-xs text-text-secondary">${item.amountUSD.toFixed(2)}</div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="text-sm text-text-primary">${item.price.toFixed(2)}</div>
                  <div className="text-xs text-text-secondary">{item.costPrice}</div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span
                    className={`text-sm font-medium ${
                      item.changePositive ? 'text-success' : 'text-danger'
                    }`}
                  >
                    {item.changePositive ? '+' : ''}{item.change24h.toFixed(2)}%
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-sm text-primary hover:text-primary-hover font-medium">
                    Trade
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
