'use client'

import React from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import { User, Mail, Phone, Shield, Bell, Globe, ChevronRight, Camera } from 'lucide-react'

const accountSections = [
  {
    title: 'Personal Information',
    icon: User,
    items: [
      { label: 'Full Name', value: 'John Doe', action: 'Edit' },
      { label: 'Email', value: 'john.doe@example.com', action: 'Verify' },
      { label: 'Phone', value: '+1 (555) 123-4567', action: 'Edit' }
    ]
  },
  {
    title: 'Security',
    icon: Shield,
    items: [
      { label: 'Two-Factor Authentication', value: 'Enabled', action: 'Manage' },
      { label: 'Password', value: '••••••••', action: 'Change' },
      { label: 'Login History', value: 'View recent activity', action: 'View' }
    ]
  },
  {
    title: 'Preferences',
    icon: Bell,
    items: [
      { label: 'Notifications', value: 'Email & Push', action: 'Configure' },
      { label: 'Language', value: 'English (US)', action: 'Change' },
      { label: 'Currency', value: 'USD', action: 'Change' }
    ]
  }
]

export default function AccountPage() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-5xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">Account Settings</h1>
              <p className="text-text-secondary">Manage your account information and preferences</p>
            </div>

            {/* Profile Card */}
            <div className="bg-surface border border-border rounded-lg p-6 mb-6">
              <div className="flex items-center gap-6 flex-wrap">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold text-white">
                    JD
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors">
                    <Camera size={16} className="text-background" />
                  </button>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-text-primary mb-1">John Doe</h2>
                  <p className="text-text-secondary mb-3">Member since January 2024</p>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span className="text-sm text-text-secondary">Verified Account</span>
                    </div>
                    <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                      Gold Tier
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Account Sections */}
            <div className="space-y-6">
              {accountSections.map((section, sectionIndex) => (
                <div key={sectionIndex} className="bg-surface border border-border rounded-lg overflow-hidden">
                  <div className="px-6 py-4 border-b border-border bg-surface-hover">
                    <div className="flex items-center gap-3">
                      <section.icon size={20} className="text-primary" />
                      <h3 className="text-lg font-semibold text-text-primary">{section.title}</h3>
                    </div>
                  </div>
                  <div className="divide-y divide-border">
                    {section.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="px-6 py-4 hover:bg-surface-hover transition-colors">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="text-sm text-text-secondary mb-1">{item.label}</div>
                            <div className="text-text-primary font-medium">{item.value}</div>
                          </div>
                          <button className="px-4 py-2 text-primary hover:bg-primary/10 rounded transition-colors flex items-center gap-2 font-medium">
                            <span>{item.action}</span>
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Verification Status */}
            <div className="mt-6 bg-surface border border-border rounded-lg p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">Verification Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                      <Shield size={20} className="text-green-500" />
                    </div>
                    <div>
                      <div className="text-text-primary font-medium">Identity Verification</div>
                      <div className="text-sm text-text-secondary">Completed</div>
                    </div>
                  </div>
                  <div className="text-green-500 font-semibold">✓ Verified</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                      <Mail size={20} className="text-green-500" />
                    </div>
                    <div>
                      <div className="text-text-primary font-medium">Email Verification</div>
                      <div className="text-sm text-text-secondary">Completed</div>
                    </div>
                  </div>
                  <div className="text-green-500 font-semibold">✓ Verified</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
                      <Phone size={20} className="text-yellow-500" />
                    </div>
                    <div>
                      <div className="text-text-primary font-medium">Phone Verification</div>
                      <div className="text-sm text-text-secondary">Pending</div>
                    </div>
                  </div>
                  <button className="text-primary hover:underline font-medium">Verify Now</button>
                </div>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="mt-6 bg-red-500/5 border border-red-500/20 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-red-500 mb-2">Danger Zone</h3>
              <p className="text-text-secondary text-sm mb-4">
                Irreversible actions that will affect your account
              </p>
              <div className="flex gap-3 flex-wrap">
                <button className="px-4 py-2 border border-red-500/30 text-red-500 hover:bg-red-500/10 rounded transition-colors font-medium">
                  Deactivate Account
                </button>
                <button className="px-4 py-2 border border-red-500/30 text-red-500 hover:bg-red-500/10 rounded transition-colors font-medium">
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
