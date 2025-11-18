'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

interface FlowStepProps {
  step: number
  title: string
  children: React.ReactNode
}

export function FlowStep({ step, title, children }: FlowStepProps) {
  return (
    <motion.div
      whileHover={{ x: 5 }}
      style={{
        background: 'white',
        padding: '20px',
        marginLeft: '40px',
        borderLeft: '5px solid var(--primary)',
        borderRadius: '5px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '-25px',
          top: '20px',
          background: 'var(--primary)',
          color: 'white',
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
        }}
      >
        {step}
      </div>
      <h4 style={{ color: 'var(--primary)', marginBottom: '10px', marginLeft: '20px' }}>
        {title}
      </h4>
      <div style={{ marginLeft: '20px', color: 'var(--text-primary)' }}>{children}</div>
    </motion.div>
  )
}

