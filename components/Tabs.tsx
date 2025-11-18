'use client'

import { motion } from 'framer-motion'
import clsx from 'clsx'

interface Tab {
  id: string
  label: string
}

interface TabsProps {
  tabs: Tab[]
  activeTab: string
  onTabChange: (tabId: string) => void
}

export function Tabs({ tabs, activeTab, onTabChange }: TabsProps) {
  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
      {tabs.map((tab) => (
        <motion.button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={clsx('tab', activeTab === tab.id && 'active')}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          style={{
            background: activeTab === tab.id ? 'var(--primary)' : 'rgba(255, 255, 255, 0.9)',
            color: activeTab === tab.id ? 'white' : 'var(--text-primary)',
            padding: '15px 25px',
            borderRadius: '10px',
            border: '2px solid',
            borderColor: activeTab === tab.id ? 'var(--primary-dark)' : 'transparent',
            cursor: 'pointer',
            fontWeight: 600,
            transition: 'all 0.3s',
            boxShadow: activeTab === tab.id 
              ? '0 5px 15px rgba(0, 0, 0, 0.2)' 
              : 'none',
          }}
        >
          {tab.label}
        </motion.button>
      ))}
    </div>
  )
}

