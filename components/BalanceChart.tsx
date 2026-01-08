'use client'

import React from 'react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'

const data = [
  { value: 0.85 },
  { value: 0.88 },
  { value: 0.87 },
  { value: 0.89 },
  { value: 0.91 },
  { value: 0.90 },
  { value: 0.92 },
  { value: 0.94 },
  { value: 0.93 },
  { value: 0.95 },
  { value: 0.94 },
  { value: 0.96 },
  { value: 0.95 },
  { value: 0.93 },
  { value: 0.91 },
  { value: 0.89 },
  { value: 0.87 },
  { value: 0.85 },
  { value: 0.83 },
  { value: 0.81 },
  { value: 0.79 },
  { value: 0.77 },
]

export default function BalanceChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <Line 
          type="monotone" 
          dataKey="value" 
          stroke="#FCD535" 
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
