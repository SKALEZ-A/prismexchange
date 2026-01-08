'use client'

import React, { useState } from 'react'
import { Download, ArrowUpRight, Wallet, Info } from 'lucide-react'
import BalanceChart from './BalanceChart'

export default function BalanceCard() {
  const [selectedCurrency, setSelectedCurrency] = useState('BTC')
  
  const balances = {
    USDT: 30000,
    SOL: 0.5556,
  }
  
  const prices = {
    USDT: 1,
    SOL: 180,
  }
  
  const totalUSD = balances.USDT * prices.USDT + balances.SOL * prices.SOL
  const totalBTC = totalUSD / 90000
  
  const displayValue = selectedCurrency === 'BTC' ? totalBTC.toFixed(8) : totalUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const displayCurrency = selectedCurrency === 'BTC' ? 'BTC' : 'USD'
  
  return (
    <div className="bg-surface rounded-lg border border-border p-4 lg:p-6">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <h2 className="text-sm text-text-secondary">Estimated Balance</h2>
            <Info size={14} className="text-text-secondary" />
          </div>
          
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-3xl lg:text-4xl font-semibold text-text-primary">{displayValue}</span>
            <button 
              onClick={() => setSelectedCurrency(selectedCurrency === 'BTC' ? 'USD' : 'BTC')}
              className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
            >
              <span className="text-base">{displayCurrency}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm">
            <span className="text-text-secondary">≈ ${totalUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <div className="flex items-center gap-2">
              <span className="text-text-secondary">Today's PnL</span>
              <span className="text-danger">≈ -$0.00 (0.13%)</span>
            </div>
          </div>
          
        </div>
        
        <div className="flex items-center gap-2 lg:gap-3 flex-wrap lg:flex-nowrap">
          <button className="px-4 py-2 bg-surface-hover hover:bg-border text-text-primary rounded transition-colors text-sm font-medium">
            Deposit
          </button>
          <button className="px-4 py-2 bg-surface-hover hover:bg-border text-text-primary rounded transition-colors text-sm font-medium">
            Withdraw
          </button>
          <button className="px-4 py-2 bg-surface-hover hover:bg-border text-text-primary rounded transition-colors text-sm font-medium">
            Cash In
          </button>
        </div>
      </div>
      
      <div className="h-32 mt-6">
        <BalanceChart />
      </div>
    </div>
  )
}
