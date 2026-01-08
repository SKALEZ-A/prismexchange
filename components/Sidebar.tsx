'use client'

import React from 'react'
import { 
  Home, 
  Wallet, 
  ShoppingCart, 
  Gift, 
  Users, 
  User, 
  UserPlus, 
  Settings 
} from 'lucide-react'

const menuItems = [
  { icon: Home, label: 'Dashboard', active: true },
  { icon: Wallet, label: 'Assets', hasSubmenu: true },
  { icon: ShoppingCart, label: 'Orders', hasSubmenu: true },
  { icon: Gift, label: 'Rewards Hub' },
  { icon: Users, label: 'Referral' },
  { icon: User, label: 'Account', hasSubmenu: true },
  { icon: UserPlus, label: 'Sub Accounts' },
  { icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="w-52 bg-surface border-r border-border flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#0B0E11" />
              <path d="M2 17L12 22L22 17" stroke="#0B0E11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="#0B0E11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-primary font-bold text-xl">BINANCE</span>
        </div>
      </div>
      
      <nav className="flex-1 py-4">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
              item.active
                ? 'bg-surface-hover text-text-primary'
                : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
            }`}
          >
            <item.icon size={18} />
            <span className="flex-1 text-left">{item.label}</span>
            {item.hasSubmenu && (
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        ))}
      </nav>
    </aside>
  )
}
