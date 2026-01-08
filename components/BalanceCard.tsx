'use client'

import React from 'react'
import { Download, ArrowUpRight, Wallet, Info } from 'lucide-react'
import BalanceChart from './BalanceChart'

export default function BalanceCard() {
  return (
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h2 className="text-sm text-text-secondary">Estimated Balance</h2>
            <Info size={14} className="text-text-secondary" />
          </div>
          
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-semibold text-text-primary">0.00000855</span>
            <button className="flex items-center gap-1 text-text-secondary hover:text-text-primary">
              <span className="text-sm">BTC</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          
          <div className="flex items-center gap-3 text-sm">
            <span className="text-text-secondary">≈ $0.77</span>
            <div className="flex items-center gap-1">
              <span className="text-text-secondary">Today's PnL</span>
              <Info size={12} className="text-text-secondary" />
            </div>
            <span className="text-danger">≈ $0.010 (19%)</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-surface-hover hover:bg-border text-text-primary rounded transition-colors">
            Deposit
          </button>
          <button className="px-4 py-2 bg-surface-hover hover:bg-border text-text-primary rounded transition-colors">
            Withdraw
          </button>
          <button className="px-4 py-2 bg-surface-hover hover:bg-border text-text-primary rounded transition-colors">
            Cash In
          </button>
        </div>
      </div>
      
      <div className="h-32">
        <BalanceChart />
      </div>
    </div>
  )
}
