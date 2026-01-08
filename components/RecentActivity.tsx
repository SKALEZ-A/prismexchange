'use client'

import React from 'react'
import { ArrowUpRight, ArrowDownLeft, RefreshCw, Clock } from 'lucide-react'

const activities = [
  { type: 'buy', coin: 'BTC', amount: '0.0005', value: '$45.00', time: '2 mins ago', status: 'completed' },
  { type: 'sell', coin: 'ETH', amount: '0.02', value: '$61.00', time: '1 hour ago', status: 'completed' },
  { type: 'deposit', coin: 'USDT', amount: '1000', value: '$1,000.00', time: '3 hours ago', status: 'completed' },
  { type: 'buy', coin: 'SOL', amount: '5.5', value: '$990.00', time: '5 hours ago', status: 'completed' },
  { type: 'withdraw', coin: 'BTC', amount: '0.001', value: '$90.00', time: '1 day ago', status: 'pending' }
]

export default function RecentActivity() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'buy':
        return <ArrowDownLeft size={16} className="text-success" />
      case 'sell':
        return <ArrowUpRight size={16} className="text-danger" />
      case 'deposit':
        return <ArrowDownLeft size={16} className="text-primary" />
      case 'withdraw':
        return <ArrowUpRight size={16} className="text-warning" />
      default:
        return <RefreshCw size={16} className="text-text-secondary" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'buy':
        return 'text-success'
      case 'sell':
        return 'text-danger'
      case 'deposit':
        return 'text-primary'
      case 'withdraw':
        return 'text-warning'
      default:
        return 'text-text-secondary'
    }
  }

  return (
    <div className="bg-surface rounded-lg border border-border p-4 lg:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Recent Activity</h2>
        <button className="text-sm text-primary hover:text-primary-hover">View All</button>
      </div>
      
      <div className="space-y-3">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-background rounded-lg hover:bg-surface-hover transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-hover flex items-center justify-center">
                {getIcon(activity.type)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-semibold capitalize ${getTypeColor(activity.type)}`}>
                    {activity.type}
                  </span>
                  <span className="text-sm text-text-primary font-medium">{activity.coin}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <Clock size={12} />
                  <span>{activity.time}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold text-text-primary">{activity.amount} {activity.coin}</div>
              <div className="text-xs text-text-secondary">{activity.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
