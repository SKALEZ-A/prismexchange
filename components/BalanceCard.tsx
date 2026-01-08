'use client'

import React, { useState } from 'react'
import { Download, ArrowUpRight, Wallet, Info } from 'lucide-react'
import BalanceChart from './BalanceChart'

export default function BalanceCard() {
  const [selectedCurrency, setSelectedCurrency] = useState('USD')
  
  const balances = {
    USDT: 30000,
    SOL: 120,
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
    <div className="bg-surface rounded-lg border border-border p-6">
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h2 className="text-sm text-text-secondary">Estimated Balance</h2>
            <Info size={14} className="text-text-secondary" />
          </div>
          
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-3xl font-semibold text-text-primary">{displayValue}</span>
            <button 
              onClick={() => setSelectedCurrency(selectedCurrency === 'BTC' ? 'USD' : 'BTC')}
              className="flex items-center gap-1 text-text-secondary hover:text-text-primary"
            >
              <span className="text-sm">{displayCurrency}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M3 5L6 8L9 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          
          <div className="flex items-center gap-3 text-sm mb-4">
            <span className="text-text-secondary">≈ ${totalUSD.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            <div className="flex items-center gap-1">
              <span className="text-text-secondary">Today's PnL</span>
              <Info size={12} className="text-text-secondary" />
            </div>
            <span className="text-success">≈ $250.00 (0.82%)</span>
          </div>
          
          <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold">₮</div>
                <span className="text-text-primary font-medium">USDT</span>
              </div>
              <div className="text-right">
                <div className="text-text-primary font-medium">{balances.USDT.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                <div className="text-text-secondary text-xs">≈ ${(balances.USDT * prices.USDT).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              </div>
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold">◎</div>
                <span className="text-text-primary font-medium">SOL</span>
              </div>
              <div className="text-right">
                <div className="text-text-primary font-medium">{balances.SOL.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                <div className="text-text-secondary text-xs">≈ ${(balances.SOL * prices.SOL).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              </div>
            </div>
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
