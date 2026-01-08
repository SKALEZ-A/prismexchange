'use client'

import React, { useState } from 'react'
import Sidebar from '../Sidebar'
import Header from '../Header'
import { Search, Filter, Download } from 'lucide-react'

const orderTabs = ['Open Orders', 'Order History', 'Trade History']
const orderTypes = ['All', 'Limit', 'Market', 'Stop-Limit']

const openOrders = [
  { date: '2024-01-08 14:30:25', pair: 'BTC/USDT', type: 'Limit', side: 'Buy', price: 89500.00, amount: 0.001, filled: 0, total: 89.50, status: 'Open' },
  { date: '2024-01-08 13:15:10', pair: 'ETH/USDT', type: 'Limit', side: 'Sell', price: 3100.00, amount: 0.05, filled: 0, total: 155.00, status: 'Open' },
]

const orderHistory = [
  { date: '2024-01-08 12:45:30', pair: 'BTC/USDT', type: 'Market', side: 'Buy', price: 90000.00, amount: 0.0005, filled: 0.0005, total: 45.00, status: 'Filled' },
  { date: '2024-01-07 18:20:15', pair: 'ETH/USDT', type: 'Limit', side: 'Buy', price: 3050.00, amount: 0.02, filled: 0.02, total: 61.00, status: 'Filled' },
  { date: '2024-01-07 10:30:45', pair: 'BTC/USDT', type: 'Limit', side: 'Sell', price: 89000.00, amount: 0.001, filled: 0.001, total: 89.00, status: 'Filled' },
]

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState('Open Orders')
  const [selectedType, setSelectedType] = useState('All')

  const currentOrders = activeTab === 'Open Orders' ? openOrders : orderHistory

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h1 className="text-2xl md:text-3xl font-bold text-text-primary">Orders</h1>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface-hover border border-border rounded text-sm transition-colors">
                  <Download size={16} />
                  <span className="hidden sm:inline">Export</span>
                </button>
              </div>
            </div>

            <div className="bg-surface rounded-lg border border-border overflow-hidden">
              <div className="flex items-center gap-4 md:gap-6 px-4 md:px-6 py-3 border-b border-border overflow-x-auto">
                {orderTabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-sm whitespace-nowrap pb-2 transition-colors relative ${
                      activeTab === tab
                        ? 'text-primary font-medium'
                        : 'text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                    )}
                  </button>
                ))}
              </div>

              <div className="p-4 md:p-6 border-b border-border">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" size={18} />
                    <input
                      type="text"
                      placeholder="Search pair"
                      className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2 overflow-x-auto">
                    {orderTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`px-4 py-2 rounded text-sm whitespace-nowrap transition-colors ${
                          selectedType === type
                            ? 'bg-primary text-background'
                            : 'bg-background border border-border text-text-secondary hover:text-text-primary'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>

                  <button className="flex items-center gap-2 px-4 py-2 bg-background border border-border rounded text-sm hover:bg-surface-hover transition-colors">
                    <Filter size={16} />
                    <span>Filter</span>
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-surface-hover">
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-text-secondary">Date</th>
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-text-secondary">Pair</th>
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-text-secondary hidden md:table-cell">Type</th>
                      <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-text-secondary">Side</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary">Price</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary hidden lg:table-cell">Amount</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary hidden lg:table-cell">Filled</th>
                      <th className="px-4 md:px-6 py-3 text-right text-xs font-medium text-text-secondary">Total</th>
                      <th className="px-4 md:px-6 py-3 text-center text-xs font-medium text-text-secondary">Status</th>
                      {activeTab === 'Open Orders' && (
                        <th className="px-4 md:px-6 py-3 text-center text-xs font-medium text-text-secondary">Action</th>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {currentOrders.map((order, index) => (
                      <tr key={index} className="border-b border-border hover:bg-surface-hover transition-colors">
                        <td className="px-4 md:px-6 py-4">
                          <div className="text-xs text-text-secondary whitespace-nowrap">{order.date}</div>
                        </td>
                        <td className="px-4 md:px-6 py-4">
                          <div className="text-sm font-medium text-text-primary whitespace-nowrap">{order.pair}</div>
                        </td>
                        <td className="px-4 md:px-6 py-4 hidden md:table-cell">
                          <div className="text-sm text-text-secondary">{order.type}</div>
                        </td>
                        <td className="px-4 md:px-6 py-4">
                          <span className={`text-sm font-medium ${order.side === 'Buy' ? 'text-success' : 'text-danger'}`}>
                            {order.side}
                          </span>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right">
                          <div className="text-sm text-text-primary">${order.price.toFixed(2)}</div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right hidden lg:table-cell">
                          <div className="text-sm text-text-primary">{order.amount}</div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right hidden lg:table-cell">
                          <div className="text-sm text-text-primary">{order.filled}</div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-right">
                          <div className="text-sm text-text-primary">${order.total.toFixed(2)}</div>
                        </td>
                        <td className="px-4 md:px-6 py-4 text-center">
                          <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                            order.status === 'Filled' 
                              ? 'bg-success/10 text-success' 
                              : 'bg-primary/10 text-primary'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        {activeTab === 'Open Orders' && (
                          <td className="px-4 md:px-6 py-4 text-center">
                            <button className="text-sm text-danger hover:text-danger/80 font-medium">
                              Cancel
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {currentOrders.length === 0 && (
                <div className="py-12 text-center">
                  <div className="text-text-secondary mb-2">No orders found</div>
                  <div className="text-sm text-text-secondary">Your orders will appear here</div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
