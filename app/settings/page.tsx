'use client'

import React, { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import { Settings as SettingsIcon, Bell, Shield, Palette, Globe, Moon, Sun } from 'lucide-react'

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true)
  const [notifications, setNotifications] = useState(true)

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">Settings</h1>
              <p className="text-text-secondary">Customize your trading experience</p>
            </div>

            <div className="space-y-6">
              <div className="bg-surface border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Palette size={20} className="text-primary" />
                  <h3 className="text-lg font-semibold text-text-primary">Appearance</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-text-primary font-medium">Dark Mode</div>
                      <div className="text-sm text-text-secondary">Use dark theme across the platform</div>
                    </div>
                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-primary' : 'bg-border'}`}
                    >
                      <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${darkMode ? 'translate-x-6' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-surface border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Bell size={20} className="text-primary" />
                  <h3 className="text-lg font-semibold text-text-primary">Notifications</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-text-primary font-medium">Push Notifications</div>
                      <div className="text-sm text-text-secondary">Receive alerts for important events</div>
                    </div>
                    <button
                      onClick={() => setNotifications(!notifications)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${notifications ? 'bg-primary' : 'bg-border'}`}
                    >
                      <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${notifications ? 'translate-x-6' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-surface border border-border rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Shield size={20} className="text-primary" />
                  <h3 className="text-lg font-semibold text-text-primary">Security</h3>
                </div>
                <div className="space-y-3">
                  <button className="w-full text-left px-4 py-3 hover:bg-surface-hover rounded transition-colors">
                    <div className="text-text-primary font-medium">Change Password</div>
                    <div className="text-sm text-text-secondary">Update your account password</div>
                  </button>
                  <button className="w-full text-left px-4 py-3 hover:bg-surface-hover rounded transition-colors">
                    <div className="text-text-primary font-medium">Two-Factor Authentication</div>
                    <div className="text-sm text-text-secondary">Add an extra layer of security</div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
