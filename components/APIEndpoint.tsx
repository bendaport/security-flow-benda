'use client'

import { motion } from 'framer-motion'

interface APIEndpointProps {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  path: string
  description?: string
}

const methodColors = {
  GET: { bg: '#4CAF50', color: 'white' },
  POST: { bg: '#2196F3', color: 'white' },
  PUT: { bg: '#FF9800', color: 'white' },
  DELETE: { bg: '#f44336', color: 'white' },
  PATCH: { bg: '#9C27B0', color: 'white' },
}

export function APIEndpoint({ method, path, description }: APIEndpointProps) {
  const colors = methodColors[method]

  return (
    <motion.div
      whileHover={{ x: 5 }}
      style={{
        background: 'white',
        padding: '15px',
        margin: '10px 0',
        borderLeft: `4px solid ${colors.bg}`,
        borderRadius: '5px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
      }}
    >
      <span
        style={{
          display: 'inline-block',
          padding: '4px 10px',
          borderRadius: '5px',
          fontWeight: 'bold',
          fontSize: '0.85em',
          background: colors.bg,
          color: colors.color,
          minWidth: '60px',
          textAlign: 'center',
        }}
      >
        {method}
      </span>
      <code
        style={{
          flex: 1,
          fontSize: '0.95em',
          color: 'var(--text-primary)',
        }}
      >
        {path}
      </code>
      {description && (
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9em' }}>{description}</span>
      )}
    </motion.div>
  )
}

