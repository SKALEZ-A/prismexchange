'use client'

import React from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import { Gift, Trophy, Star, Zap, Clock, ChevronRight } from 'lucide-react'

const rewardCards = [
  {
    icon: Trophy,
    title: 'Trading Competition',
    description: 'Compete with traders worldwide',
    reward: 'Up to $10,000',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Star,
    title: 'Loyalty Program',
    description: 'Earn points on every trade',
    reward: '2x Points',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Zap,
    title: 'Staking Rewards',
    description: 'Stake and earn passive income',
    reward: 'Up to 12% APY',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Gift,
    title: 'Welcome Bonus',
    description: 'New user exclusive offer',
    reward: '$50 Bonus',
    color: 'from-green-500 to-emerald-500'
  }
]

const activeRewards = [
  { name: 'Daily Login Bonus', progress: 75, total: 100, expires: '2 days' },
  { name: 'Trading Volume Challenge', progress: 450, total: 1000, expires: '5 days' },
  { name: 'Referral Milestone', progress: 3, total: 5, expires: '10 days' }
]

export default function RewardsPage() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">Rewards Hub</h1>
              <p className="text-text-secondary">Earn rewards while you trade and invest</p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-surface border border-border rounded-lg p-4">
                <div className="text-text-secondary text-sm mb-1">Total Earned</div>
                <div className="text-2xl font-bold text-primary">$1,245.50</div>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4">
                <div className="text-text-secondary text-sm mb-1">Loyalty Points</div>
                <div className="text-2xl font-bold text-text-primary">8,450</div>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4">
                <div className="text-text-secondary text-sm mb-1">Active Rewards</div>
                <div className="text-2xl font-bold text-text-primary">3</div>
              </div>
              <div className="bg-surface border border-border rounded-lg p-4">
                <div className="text-text-secondary text-sm mb-1">Tier Level</div>
                <div className="text-2xl font-bold text-accent">Gold</div>
              </div>
            </div>

            {/* Reward Cards */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-text-primary mb-4">Available Rewards</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {rewardCards.map((card, index) => (
                  <div
                    key={index}
                    className="bg-surface border border-border rounded-lg p-5 hover:border-primary transition-all cursor-pointer group"
                  >
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
                      <card.icon size={24} className="text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-text-secondary mb-3">{card.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-primary font-bold">{card.reward}</span>
                      <ChevronRight size={18} className="text-text-secondary group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Active Rewards Progress */}
            <div>
              <h2 className="text-xl font-bold text-text-primary mb-4">Active Challenges</h2>
              <div className="bg-surface border border-border rounded-lg divide-y divide-border">
                {activeRewards.map((reward, index) => (
                  <div key={index} className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-text-primary font-semibold mb-1">{reward.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-text-secondary">
                          <Clock size={14} />
                          <span>Expires in {reward.expires}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-text-primary font-semibold">{reward.progress}/{reward.total}</div>
                        <div className="text-xs text-text-secondary">{Math.round((reward.progress / reward.total) * 100)}%</div>
                      </div>
                    </div>
                    <div className="w-full bg-background rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all"
                        style={{ width: `${(reward.progress / reward.total) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
