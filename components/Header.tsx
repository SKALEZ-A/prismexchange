'use client'

import React from 'react'
import { 
  Search, 
  Download, 
  User, 
  Wallet, 
  MessageSquare, 
  QrCode, 
  Globe, 
  Moon 
} from 'lucide-react'

const navItems = [
  { label: 'Buy Crypto', hasDropdown: false },
  { label: 'Markets', hasDropdown: false },
  { label: 'Trade', hasDropdown: true },
  { label: 'Futures', hasDropdown: true },
  { label: 'Earn', hasDropdown: true },
  { label: 'Square', hasDropdown: true },
  { label: 'More', hasDropdown: true },
]

export default function Header() {
  return (
    <header className="bg-surface border-b border-border">
      <div className="flex items-center justify-between px-6 py-3">
        <nav className="flex items-center gap-6">
          {navItems.map((item, index) => (
            <button
              key={index}
              className="flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              <span>{item.label}</span>
              {item.hasDropdown && (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          ))}
        </nav>
        
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-surface-hover rounded transition-colors">
            <Search size={20} className="text-text-secondary" />
          </button>
          
          <button className="px-4 py-2 bg-primary hover:bg-primary-hover text-background font-medium rounded transition-colors flex items-center gap-2">
            <Download size={16} />
            <span>Deposit</span>
          </button>
          
          <button className="p-2 hover:bg-surface-hover rounded transition-colors">
            <User size={20} className="text-text-secondary" />
          </button>
          
          <button className="p-2 hover:bg-surface-hover rounded transition-colors">
            <Wallet size={20} className="text-text-secondary" />
          </button>
          
          <button className="p-2 hover:bg-surface-hover rounded transition-colors">
            <MessageSquare size={20} className="text-text-secondary" />
          </button>
          
          <button className="p-2 hover:bg-surface-hover rounded transition-colors">
            <QrCode size={20} className="text-text-secondary" />
          </button>
          
          <button className="p-2 hover:bg-surface-hover rounded transition-colors">
            <Globe size={20} className="text-text-secondary" />
          </button>
          
          <button className="p-2 hover:bg-surface-hover rounded transition-colors">
            <Moon size={20} className="text-text-secondary" />
          </button>
        </div>
      </div>
    </header>
  )
}
