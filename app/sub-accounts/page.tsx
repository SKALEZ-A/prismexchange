'use client'

import React from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import { UserPlus, Plus, MoreVertical, TrendingUp, Wallet } from 'lucide-react'

const subAccounts = [
  { name: 'Trading Account', balance: '$12,450.00', pnl: '+$1,234', pnlPercent: '+11.2%', status: 'Active' },
  { name: 'Savings Account', balance: '$25,000.00', pnl: '+$450', pnlPercent: '+1.8%', status: 'Active' },
  { name: 'Test Account', balance: '$500.00', pnl: '-$50', pnlPercent: '-10%', status: 'Active' }
]

export default function SubAccountsPage() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">Sub Accounts</h1>
                <p className="text-text-secondary">Manage multiple accounts for different strategies</p>
              </div>
              <button className="px-4 py-2 bg-primary hover:bg-primary-hover text-background font-medium rounded transition-colors flex items-center gap-2">
                <Plus size={18} />
                <span>Create Sub Account</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-surface border border-border rounded-lg p-4">
                <div className="text-text-secondary text-sm mb-1">Total Balance</div>
                <div className="text-2xl font-bold text-text-primary">$37,950.00</div>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4">
                <div className="text-text-secondary text-sm mb-1">Total P&L</div>
                <div className="text-2xl font-bold text-green-500">+$1,634</div>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4">
                <div className="text-text-secondary text-sm mb-1">Active Accounts</div>
                <div className="text-2xl font-bold text-text-primary">{subAccounts.length}</div>
              </div>
            </div>

            <div className="space-y-4">
              {subAccounts.map((account, index) => (
                <div key={index} className="bg-surface border border-border rounded-lg p-6 hover:border-primary transition-all">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Wallet size={24} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-text-primary mb-1">{account.name}</h3>
                        <span className="text-xs px-2 py-1 bg-green-500/10 text-green-500 rounded">{account.status}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="text-sm text-text-secondary mb-1">Balance</div>
                        <div className="text-xl font-bold text-text-primary">{account.balance}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-text-secondary mb-1">P&L</div>
                        <div className={`text-xl font-bold ${account.pnl.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                          {account.pnl} <span className="text-sm">({account.pnlPercent})</span>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-surface-hover rounded transition-colors">
                        <MoreVertical size={20} className="text-text-secondary" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
