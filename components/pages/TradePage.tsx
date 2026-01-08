'use client'

import React, { useState } from 'react'
import Sidebar from '../Sidebar'
import Header from '../Header'
import { TrendingUp, TrendingDown, Star, Info } from 'lucide-react'

const orderBookData = {
  bids: [
    { price: 90120.50, amount: 0.5234, total: 47165.23 },
    { price: 90119.00, amount: 1.2345, total: 111261.96 },
    { price: 90118.50, amount: 0.8765, total: 78998.91 },
    { price: 90117.00, amount: 2.1234, total: 191310.44 },
    { price: 90116.50, amount: 0.4567, total: 41154.21 },
  ],
  asks: [
    { price: 90125.50, amount: 0.6789, total: 61194.20 },
    { price: 90126.00, amount: 1.4567, total: 131302.54 },
    { price: 90127.50, amount: 0.9876, total: 89013.87 },
    { price: 90128.00, amount: 1.7654, total: 159124.03 },
    { price: 90129.50, amount: 0.5432, total: 48958.37 },
  ]
}

const recentTrades = [
  { price: 90125.50, amount: 0.0234, time: '14:35:23', side: 'buy' },
  { price: 90124.00, amount: 0.1567, time: '14:35:20', side: 'sell' },
  { price: 90125.50, amount: 0.0891, time: '14:35:18', side: 'buy' },
  { price: 90123.00, amount: 0.2345, time: '14:35:15', side: 'sell' },
  { price: 90126.00, amount: 0.0567, time: '14:35:12', side: 'buy' },
]

export default function TradePage() {
  const [orderType, setOrderType] = useState<'limit' | 'market'>('limit')
  const [side, setSide] = useState<'buy' | 'sell'>('buy')
  const [price, setPrice] = useState('90125.50')
  const [amount, setAmount] = useState('')
  const [total, setTotal] = useState('')

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto">
          <div className="h-full flex flex-col lg:grid lg:grid-cols-12 gap-0">
            {/* Left Column - Order Book & Recent Trades */}
            <div className="lg:col-span-3 border-r border-border flex flex-col">
              {/* Pair Info */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-surface-hover flex items-center justify-center text-xl">
                    ₿
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-text-primary">BTC/USDT</span>
                      <button className="p-1 hover:bg-surface-hover rounded transition-colors">
                        <Star size={16} className="text-text-secondary" />
                      </button>
                    </div>
                    <div className="text-xs text-text-secondary">Bitcoin</div>
                  </div>
                </div>
                <div className="text-2xl font-bold text-success mb-1">$90,125.50</div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-success flex items-center gap-1">
                    <TrendingUp size={14} />
                    +2.45%
                  </span>
                  <span className="text-text-secondary">24h</span>
                </div>
              </div>

              {/* Market Stats */}
              <div className="p-4 border-b border-border grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-text-secondary mb-1">24h High</div>
                  <div className="text-text-primary font-medium">$91,200.00</div>
                </div>
                <div>
                  <div className="text-text-secondary mb-1">24h Low</div>
                  <div className="text-text-primary font-medium">$88,500.00</div>
                </div>
                <div>
                  <div className="text-text-secondary mb-1">24h Volume(BTC)</div>
                  <div className="text-text-primary font-medium">27,456.78</div>
                </div>
                <div>
                  <div className="text-text-secondary mb-1">24h Volume(USDT)</div>
                  <div className="text-text-primary font-medium">2.45B</div>
                </div>
              </div>

              {/* Order Book */}
              <div className="flex-1 overflow-hidden flex flex-col">
                <div className="p-4 border-b border-border">
                  <h3 className="text-sm font-semibold text-text-primary">Order Book</h3>
                </div>
                <div className="flex-1 overflow-y-auto">
                  <div className="text-xs">
                    <div className="grid grid-cols-3 gap-2 px-4 py-2 text-text-secondary border-b border-border">
                      <div>Price(USDT)</div>
                      <div className="text-right">Amount(BTC)</div>
                      <div className="text-right">Total</div>
                    </div>
                    
                    {/* Asks (Sell Orders) */}
                    <div className="space-y-0.5 p-2">
                      {orderBookData.asks.reverse().map((ask, index) => (
                        <div key={index} className="grid grid-cols-3 gap-2 px-2 py-1 hover:bg-surface-hover rounded cursor-pointer">
                          <div className="text-danger font-medium">{ask.price.toFixed(2)}</div>
                          <div className="text-right text-text-primary">{ask.amount.toFixed(4)}</div>
                          <div className="text-right text-text-secondary">{ask.total.toFixed(2)}</div>
                        </div>
                      ))}
                    </div>

                    {/* Current Price */}
                    <div className="px-4 py-2 bg-surface-hover border-y border-border">
                      <div className="text-success font-bold">90,125.50</div>
                      <div className="text-text-secondary text-xs">≈ $90,125.50</div>
                    </div>

                    {/* Bids (Buy Orders) */}
                    <div className="space-y-0.5 p-2">
                      {orderBookData.bids.map((bid, index) => (
                        <div key={index} className="grid grid-cols-3 gap-2 px-2 py-1 hover:bg-surface-hover rounded cursor-pointer">
                          <div className="text-success font-medium">{bid.price.toFixed(2)}</div>
                          <div className="text-right text-text-primary">{bid.amount.toFixed(4)}</div>
                          <div className="text-right text-text-secondary">{bid.total.toFixed(2)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Column - Chart */}
            <div className="lg:col-span-6 border-r border-border flex flex-col min-h-[400px] lg:min-h-0">
              <div className="p-4 border-b border-border">
                <div className="flex items-center gap-4 overflow-x-auto">
                  {['1m', '5m', '15m', '1h', '4h', '1D', '1W'].map((interval) => (
                    <button
                      key={interval}
                      className="px-3 py-1.5 text-sm rounded hover:bg-surface-hover transition-colors text-text-secondary hover:text-text-primary whitespace-nowrap"
                    >
                      {interval}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex-1 flex items-center justify-center bg-surface/30">
                <div className="text-center">
                  <div className="text-6xl mb-4">📈</div>
                  <div className="text-text-secondary">Trading Chart</div>
                  <div className="text-sm text-text-secondary mt-2">Chart visualization would go here</div>
                </div>
              </div>

              {/* Recent Trades */}
              <div className="border-t border-border">
                <div className="p-4 border-b border-border">
                  <h3 className="text-sm font-semibold text-text-primary">Recent Trades</h3>
                </div>
                <div className="overflow-x-auto">
                  <div className="text-xs">
                    <div className="grid grid-cols-3 gap-4 px-4 py-2 text-text-secondary border-b border-border">
                      <div>Price(USDT)</div>
                      <div className="text-right">Amount(BTC)</div>
                      <div className="text-right">Time</div>
                    </div>
                    {recentTrades.map((trade, index) => (
                      <div key={index} className="grid grid-cols-3 gap-4 px-4 py-2 hover:bg-surface-hover">
                        <div className={trade.side === 'buy' ? 'text-success' : 'text-danger'}>
                          {trade.price.toFixed(2)}
                        </div>
                        <div className="text-right text-text-primary">{trade.amount.toFixed(4)}</div>
                        <div className="text-right text-text-secondary">{trade.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Trading Panel */}
            <div className="lg:col-span-3 flex flex-col">
              <div className="p-4 border-b border-border">
                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => setSide('buy')}
                    className={`flex-1 py-2 rounded font-medium transition-colors ${
                      side === 'buy'
                        ? 'bg-success text-white'
                        : 'bg-surface text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    Buy
                  </button>
                  <button
                    onClick={() => setSide('sell')}
                    className={`flex-1 py-2 rounded font-medium transition-colors ${
                      side === 'sell'
                        ? 'bg-danger text-white'
                        : 'bg-surface text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    Sell
                  </button>
                </div>

                <div className="flex gap-2 mb-4">
                  <button
                    onClick={() => setOrderType('limit')}
                    className={`px-4 py-1.5 rounded text-sm transition-colors ${
                      orderType === 'limit'
                        ? 'bg-primary text-background'
                        : 'bg-surface text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    Limit
                  </button>
                  <button
                    onClick={() => setOrderType('market')}
                    className={`px-4 py-1.5 rounded text-sm transition-colors ${
                      orderType === 'market'
                        ? 'bg-primary text-background'
                        : 'bg-surface text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    Market
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-text-secondary">Available</span>
                    <span className="text-text-primary">0.00000855 BTC</span>
                  </div>

                  {orderType === 'limit' && (
                    <div>
                      <label className="block text-xs text-text-secondary mb-2">Price</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                          className="w-full px-3 py-2 bg-surface border border-border rounded text-sm focus:outline-none focus:border-primary"
                        />
                        <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-text-secondary">
                          USDT
                        </span>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs text-text-secondary mb-2">Amount</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full px-3 py-2 bg-surface border border-border rounded text-sm focus:outline-none focus:border-primary"
                      />
                      <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-text-secondary">
                        BTC
                      </span>
                    </div>
                    <div className="flex gap-2 mt-2">
                      {['25%', '50%', '75%', '100%'].map((percent) => (
                        <button
                          key={percent}
                          className="flex-1 py-1 bg-surface hover:bg-surface-hover rounded text-xs transition-colors"
                        >
                          {percent}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-text-secondary mb-2">Total</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={total}
                        onChange={(e) => setTotal(e.target.value)}
                        placeholder="0.00"
                        className="w-full px-3 py-2 bg-surface border border-border rounded text-sm focus:outline-none focus:border-primary"
                      />
                      <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-text-secondary">
                        USDT
                      </span>
                    </div>
                  </div>

                  <button
                    className={`w-full py-3 rounded font-medium transition-colors ${
                      side === 'buy'
                        ? 'bg-success hover:bg-success/90 text-white'
                        : 'bg-danger hover:bg-danger/90 text-white'
                    }`}
                  >
                    {side === 'buy' ? 'Buy' : 'Sell'} BTC
                  </button>

                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-text-secondary">Total Account Value</span>
                      <span className="text-text-primary">$1.53</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-text-secondary">Max {side === 'buy' ? 'Buy' : 'Sell'}</span>
                      <span className="text-text-primary">0.00000855 BTC</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
