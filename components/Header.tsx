'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { 
  Search, 
  Download, 
  User, 
  Wallet, 
  MessageSquare, 
  QrCode, 
  Globe, 
  Moon,
  ChevronDown 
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
  const [showNav, setShowNav] = useState(false)

  return (
    <header className="bg-surface border-b border-border">
      <div className="flex items-center justify-between px-4 lg:px-6 py-3">
        <div className="flex items-center gap-6">
          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6">
            {navItems.map((item, index) => (
              <button
                key={index}
                className="flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                <span>{item.label}</span>
                {item.hasDropdown && <ChevronDown size={14} />}
              </button>
            ))}
          </nav>
        </div>
        
        {/* Mobile: Show placeholder or compact nav */}
        <div className="xl:hidden flex items-center gap-2">
          <Image 
            src="/Binance_Logo.png" 
            alt="Binance Logo" 
            width={24} 
            height={24}
            className="object-contain"
          />
          <span className="text-primary text-sm">BINANCE</span>
        </div>
        
        {/* Action Buttons */}
        <div className="flex items-center gap-2 lg:gap-3">
          {/* Search - Hidden on small mobile */}
          <button className="hidden sm:block p-2 hover:bg-surface-hover rounded transition-colors">
            <Search size={20} className="text-text-secondary" />
          </button>
          
          {/* Deposit Button */}
          <button className="px-3 lg:px-4 py-2 bg-primary hover:bg-primary-hover text-background font-medium rounded transition-colors flex items-center gap-2">
            <Download size={16} />
            <span className="hidden sm:inline">Deposit</span>
          </button>
          
          {/* User Actions - Show only essential on mobile */}
          <button className="p-2 hover:bg-surface-hover rounded transition-colors">
            <User size={20} className="text-text-secondary" />
          </button>
          
          <button className="hidden md:block p-2 hover:bg-surface-hover rounded transition-colors">
            <Wallet size={20} className="text-text-secondary" />
          </button>
          
          <button className="hidden lg:block p-2 hover:bg-surface-hover rounded transition-colors">
            <MessageSquare size={20} className="text-text-secondary" />
          </button>
          
          <button className="hidden lg:block p-2 hover:bg-surface-hover rounded transition-colors">
            <QrCode size={20} className="text-text-secondary" />
          </button>
          
          <button className="hidden md:block p-2 hover:bg-surface-hover rounded transition-colors">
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
