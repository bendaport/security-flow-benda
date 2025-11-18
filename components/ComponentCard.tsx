'use client'

import { motion } from 'framer-motion'

interface Detail {
  label: string
  value: string
}

interface ComponentCardProps {
  title: string
  subtitle?: string
  details: Detail[]
  color?: 'success' | 'info' | 'warning' | 'error' | 'primary'
}

const colorMap = {
  success: { border: '#4CAF50', bg: '#e8f5e9' },
  info: { border: '#2196F3', bg: '#e3f2fd' },
  warning: { border: '#FF9800', bg: '#fff3e0' },
  error: { border: '#f44336', bg: '#ffebee' },
  primary: { border: '#667eea', bg: '#f3e5f5' },
}

export function ComponentCard({ title, subtitle, details, color = 'primary' }: ComponentCardProps) {
  const colors = colorMap[color]

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      style={{
        background: 'white',
        border: `2px solid ${colors.border}`,
        borderRadius: '10px',
        padding: '20px',
        boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
      }}
    >
      <h4 style={{ color: colors.border, marginBottom: '10px', fontSize: '1.2em' }}>
        {title}
      </h4>
      {subtitle && (
        <p style={{ color: 'var(--text-secondary)', marginBottom: '15px', fontSize: '0.9em' }}>
          {subtitle}
        </p>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {details.map((detail, index) => (
          <div key={index} style={{ fontSize: '0.9em' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{detail.label}:</strong>{' '}
            <span style={{ color: 'var(--text-secondary)' }}>{detail.value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

