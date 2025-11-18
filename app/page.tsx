'use client'

import { useState } from 'react'
import { Tabs } from '@/components/Tabs'
import { Overview } from '@/components/sections/Overview'
import { Architecture } from '@/components/sections/Architecture'
import { UserCreationFlow } from '@/components/sections/UserCreationFlow'
import { Databases } from '@/components/sections/Databases'
import { APIs } from '@/components/sections/APIs'
import { InteractiveDemo } from '@/components/sections/InteractiveDemo'

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview')

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'user-creation', label: 'User Creation Flow' },
    { id: 'databases', label: 'Databases' },
    { id: 'apis', label: 'API Endpoints' },
    { id: 'demo', label: 'Interactive Demo' },
  ]

  return (
    <div className="container">
      <header className="card" style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h1 style={{ color: 'var(--primary)', fontSize: '2.5em', marginBottom: '10px' }}>
          🚀 ZeroPort Admin Panel BMC
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1em' }}>
          Complete Architecture & Data Flow Demonstration
        </p>
      </header>

      <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="card" style={{ minHeight: '600px', marginTop: '20px' }}>
        {activeTab === 'overview' && <Overview />}
        {activeTab === 'architecture' && <Architecture />}
        {activeTab === 'user-creation' && <UserCreationFlow />}
        {activeTab === 'databases' && <Databases />}
        {activeTab === 'apis' && <APIs />}
        {activeTab === 'demo' && <InteractiveDemo />}
      </div>
    </div>
  )
}

