'use client'

import React from 'react'
import { Megaphone, Gift, AlertCircle, Info } from 'lucide-react'

const announcements = [
  { 
    type: 'promo', 
    icon: Gift, 
    title: 'New Year Trading Competition', 
    description: 'Win up to $10,000 in prizes. Join now!',
    color: 'text-primary'
  },
  { 
    type: 'update', 
    icon: Megaphone, 
    title: 'New Listing: PEPE/USDT', 
    description: 'Trading starts today at 12:00 UTC',
    color: 'text-accent'
  },
  { 
    type: 'info', 
    icon: Info, 
    title: 'Scheduled Maintenance', 
    description: 'System upgrade on Jan 10, 02:00-04:00 UTC',
    color: 'text-info'
  }
]

export default function Announcements() {
  return (
    <div className="bg-surface rounded-lg border border-border p-4 lg:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Announcements</h2>
        <button className="text-sm text-primary hover:text-primary-hover">View All</button>
      </div>
      
      <div className="space-y-3">
        {announcements.map((announcement, index) => (
          <div key={index} className="flex items-start gap-3 p-3 bg-background rounded-lg hover:bg-surface-hover transition-colors cursor-pointer">
            <div className={`w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center flex-shrink-0 ${announcement.color}`}>
              <announcement.icon size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-text-primary mb-1">{announcement.title}</h3>
              <p className="text-xs text-text-secondary">{announcement.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
