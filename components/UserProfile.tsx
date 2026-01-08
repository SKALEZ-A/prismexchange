'use client'

import React from 'react'
import Image from 'next/image'
import { Instagram, Twitter } from 'lucide-react'

export default function UserProfile() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-surface-hover flex items-center justify-center">
            <Image 
              src="/avatar.png" 
              alt="User Avatar" 
              width={64} 
              height={64}
              className="object-cover"
            />
          </div>
        </div>
        
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Skalez</h1>
          <div className="flex items-center gap-4 mt-1">
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-secondary">UID</span>
              <span className="text-sm text-text-primary">87839174</span>
              <button className="text-text-secondary hover:text-text-primary">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="4" y="4" width="8" height="8" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  <path d="M10 2H2V10" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                </svg>
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <Instagram size={14} className="text-text-secondary" />
              <Twitter size={14} className="text-text-secondary" />
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-8">
        <div>
          <div className="text-xs text-text-secondary mb-1">VIP Level</div>
          <div className="flex items-center gap-1">
            <span className="text-sm text-text-primary">Regular User</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
        
        <div>
          <div className="text-xs text-text-secondary mb-1">Following</div>
          <div className="text-sm text-text-primary">0</div>
        </div>
        
        <div>
          <div className="text-xs text-text-secondary mb-1">Followers</div>
          <div className="flex items-center gap-1">
            <span className="text-sm text-text-primary">0</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
              <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
