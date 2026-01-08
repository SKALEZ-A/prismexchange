'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { 
  Home, 
  Wallet, 
  ShoppingCart, 
  Gift, 
  Users, 
  User, 
  UserPlus, 
  Settings,
  Menu,
  X
} from 'lucide-react'

const menuItems = [
  { icon: Home, label: 'Dashboard', href: '/dashboard' },
  { icon: Wallet, label: 'Assets', href: '/assets' },
  { icon: ShoppingCart, label: 'Orders', href: '/orders' },
  { icon: Gift, label: 'Rewards Hub', href: '/rewards' },
  { icon: Users, label: 'Referral', href: '/referral' },
  { icon: User, label: 'Account', href: '/account' },
  { icon: UserPlus, label: 'Sub Accounts', href: '/sub-accounts' },
  { icon: Settings, label: 'Settings', href: '/settings' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-surface rounded-lg border border-border hover:bg-surface-hover transition-colors"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-64 lg:w-52 bg-surface border-r border-border flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <Link href="/dashboard" className="p-4 border-b border-border block">
          <div className="flex items-center gap-2">
            <Image 
              src="/Binance_Logo.png" 
              alt="Binance Logo" 
              width={32} 
              height={32}
              className="object-contain"
            />
            <span className="text-lg font-semibold text-primary">BINANCE</span>
          </div>
        </Link>
        
        <nav className="flex-1 py-4 overflow-y-auto">
          {menuItems.map((item, index) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={index}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all ${
                  isActive
                    ? 'bg-primary/10 text-primary border-l-2 border-primary'
                    : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary border-l-2 border-transparent'
                }`}
              >
                <item.icon size={18} />
                <span className="flex-1 text-left">{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
