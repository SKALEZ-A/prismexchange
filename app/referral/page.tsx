'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import { Users, Copy, Share2, Gift, TrendingUp, CheckCircle } from 'lucide-react'

const referralStats = [
  { label: 'Total Referrals', value: '24', icon: Users },
  { label: 'Active Referrals', value: '18', icon: CheckCircle },
  { label: 'Total Earned', value: '$450', icon: Gift },
  { label: 'This Month', value: '$125', icon: TrendingUp }
]

const recentReferrals = [
  { name: 'User #1234', date: '2 days ago', status: 'Active', earned: '$25' },
  { name: 'User #5678', date: '5 days ago', status: 'Active', earned: '$25' },
  { name: 'User #9012', date: '1 week ago', status: 'Pending', earned: '$0' },
  { name: 'User #3456', date: '2 weeks ago', status: 'Active', earned: '$25' }
]

export default function ReferralPage() {
  const [copied, setCopied] = useState(false)
  const referralCode = 'PRISMA-XYZ123'
  const referralLink = `https://prisma.exchange/ref/${referralCode}`

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">Referral Program</h1>
              <p className="text-text-secondary">Invite friends and earn rewards together</p>
            </div>

            {/* Referral Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {referralStats.map((stat, index) => (
                <div key={index} className="bg-surface border border-border rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <stat.icon size={20} className="text-primary" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-text-secondary">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Referral Link Section */}
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-text-primary mb-4">Your Referral Link</h2>
              <p className="text-text-secondary mb-4">
                Share your unique referral link and earn <span className="text-primary font-semibold">$25</span> for each friend who signs up and trades!
              </p>
              
              <div className="bg-surface border border-border rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-text-secondary mb-1">Referral Code</div>
                    <div className="text-text-primary font-mono font-semibold truncate">{referralCode}</div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={copyToClipboard}
                      className="px-4 py-2 bg-primary hover:bg-primary-hover text-background font-medium rounded transition-colors flex items-center gap-2"
                    >
                      {copied ? <CheckCircle size={16} /> : <Copy size={16} />}
                      <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                    </button>
                    <button className="px-4 py-2 bg-surface-hover hover:bg-border text-text-primary font-medium rounded transition-colors flex items-center gap-2">
                      <Share2 size={16} />
                      <span className="hidden sm:inline">Share</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-sm text-text-secondary">
                <span className="font-semibold text-text-primary">Full Link:</span> {referralLink}
              </div>
            </div>

            {/* How it Works */}
            <div className="bg-surface border border-border rounded-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-text-primary mb-4">How It Works</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary font-bold text-xl">1</span>
                  </div>
                  <h3 className="font-semibold text-text-primary mb-2">Share Your Link</h3>
                  <p className="text-sm text-text-secondary">Send your referral link to friends via email, social media, or messaging apps</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary font-bold text-xl">2</span>
                  </div>
                  <h3 className="font-semibold text-text-primary mb-2">Friend Signs Up</h3>
                  <p className="text-sm text-text-secondary">Your friend creates an account using your referral link</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <span className="text-primary font-bold text-xl">3</span>
                  </div>
                  <h3 className="font-semibold text-text-primary mb-2">Earn Rewards</h3>
                  <p className="text-sm text-text-secondary">Both you and your friend receive rewards when they complete their first trade</p>
                </div>
              </div>
            </div>

            {/* Recent Referrals */}
            <div>
              <h2 className="text-xl font-bold text-text-primary mb-4">Recent Referrals</h2>
              <div className="bg-surface border border-border rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-surface-hover">
                      <tr>
                        <th className="text-left px-6 py-3 text-sm font-semibold text-text-secondary">User</th>
                        <th className="text-left px-6 py-3 text-sm font-semibold text-text-secondary">Date</th>
                        <th className="text-left px-6 py-3 text-sm font-semibold text-text-secondary">Status</th>
                        <th className="text-right px-6 py-3 text-sm font-semibold text-text-secondary">Earned</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {recentReferrals.map((referral, index) => (
                        <tr key={index} className="hover:bg-surface-hover transition-colors">
                          <td className="px-6 py-4 text-text-primary font-medium">{referral.name}</td>
                          <td className="px-6 py-4 text-text-secondary text-sm">{referral.date}</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex px-2 py-1 rounded text-xs font-semibold ${
                              referral.status === 'Active' 
                                ? 'bg-green-500/10 text-green-500' 
                                : 'bg-yellow-500/10 text-yellow-500'
                            }`}>
                              {referral.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right text-primary font-semibold">{referral.earned}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
