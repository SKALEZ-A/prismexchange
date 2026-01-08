'use client'

import React, { useState } from 'react'
import { ArrowDownUp, Wallet } from 'lucide-react'

export default function QuickTrade() {
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy')
  const [amount, setAmount] = useState('')
  const [selectedCoin, setSelectedCoin] = useState('BTC')

  return (
    <div className="bg-surface rounded-lg border border-border p-4 lg:p-6">
      <h2 className="text-lg font-semibold text-text-primary mb-4">Quick Trade</h2>
      
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTradeType('buy')}
          className={`flex-1 py-2 rounded font-medium transition-colors ${
            tradeType === 'buy'
              ? 'bg-success text-white'
              : 'bg-background text-text-secondary hover:text-text-primary'
          }`}
        >
          Buy
        </button>
        <button
          onClick={() => setTradeType('sell')}
          className={`flex-1 py-2 rounded font-medium transition-colors ${
            tradeType === 'sell'
              ? 'bg-danger text-white'
              : 'bg-background text-text-secondary hover:text-text-primary'
          }`}
        >
          Sell
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-sm text-text-secondary mb-2 block">Select Coin</label>
          <select
            value={selectedCoin}
            onChange={(e) => setSelectedCoin(e.target.value)}
            className="w-full px-4 py-2 bg-background border border-border rounded text-text-primary focus:outline-none focus:border-primary transition-colors"
          >
            <option value="BTC">Bitcoin (BTC)</option>
            <option value="ETH">Ethereum (ETH)</option>
            <option value="SOL">Solana (SOL)</option>
            <option value="BNB">BNB (BNB)</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-text-secondary mb-2 block">Amount (USD)</label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-4 py-2 bg-background border border-border rounded text-text-primary focus:outline-none focus:border-primary transition-colors"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-primary hover:text-primary-hover font-medium">
              MAX
            </button>
          </div>
        </div>

        <div className="bg-background rounded p-3 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Price</span>
            <span className="text-text-primary font-medium">$90,125.50</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Fee (0.1%)</span>
            <span className="text-text-primary font-medium">$0.00</span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between">
            <span className="text-text-secondary">You'll receive</span>
            <span className="text-text-primary font-semibold">0.00000000 {selectedCoin}</span>
          </div>
        </div>

        <button className={`w-full py-3 rounded font-semibold transition-colors ${
          tradeType === 'buy'
            ? 'bg-success hover:bg-success/90 text-white'
            : 'bg-danger hover:bg-danger/90 text-white'
        }`}>
          {tradeType === 'buy' ? 'Buy' : 'Sell'} {selectedCoin}
        </button>

        <div className="flex items-center justify-center gap-2 text-sm text-text-secondary">
          <Wallet size={14} />
          <span>Available: $30,100.00</span>
        </div>
      </div>
    </div>
  )
}
