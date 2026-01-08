'use client'

import React from 'react'
import { TrendingUp, DollarSign, Activity, Percent } from 'lucide-react'

const stats = [
  { label: '24h Trading Volume', value: '$4.2B', change: '+12.5%', icon: Activity, positive: true },
  { label: 'Total Portfolio Value', value: '$30,100', change: '+$250', icon: DollarSign, positive: true },
  { label: '24h Profit/Loss', value: '+$450', change: '+1.52%', icon: TrendingUp, positive: true },
  { label: 'Win Rate', value: '68.5%', change: '+2.3%', icon: Percent, positive: true }
]

export default function TradingStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div key={index} className="bg-surface rounded-lg border border-border p-4 hover:border-primary transition-all">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <stat.icon size={20} className="text-primary" />
            </div>
            <span className={`text-xs font-semibold ${stat.positive ? 'text-success' : 'text-danger'}`}>
              {stat.change}
            </span>
          </div>
          <div className="text-2xl font-bold text-text-primary mb-1">{stat.value}</div>
          <div className="text-sm text-text-secondary">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
