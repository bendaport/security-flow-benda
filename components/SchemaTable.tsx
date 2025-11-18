'use client'

import { motion } from 'framer-motion'

interface SchemaTableProps {
  name: string
  fields: string[]
}

export function SchemaTable({ name, fields }: SchemaTableProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      style={{
        background: 'white',
        border: '2px solid var(--primary)',
        borderRadius: '10px',
        padding: '15px',
        boxShadow: '0 5px 15px rgba(0, 0, 0, 0.1)',
      }}
    >
      <h4
        style={{
          color: 'var(--primary)',
          marginBottom: '10px',
          paddingBottom: '10px',
          borderBottom: '2px solid var(--border-color)',
        }}
      >
        {name}
      </h4>
      {fields.map((field, index) => (
        <div
          key={index}
          style={{
            padding: '8px',
            borderBottom: index < fields.length - 1 ? '1px solid #f0f0f0' : 'none',
            fontSize: '0.9em',
          }}
        >
          <strong style={{ color: 'var(--text-primary)' }}>{field.split(':')[0]}:</strong>
          <span style={{ color: 'var(--text-secondary)' }}> {field.split(':').slice(1).join(':')}</span>
        </div>
      ))}
    </motion.div>
  )
}

