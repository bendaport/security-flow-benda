'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Trash2 } from 'lucide-react'
import { InfoBox } from '@/components/InfoBox'

interface LogEntry {
  type: 'info' | 'request' | 'response' | 'success' | 'error'
  message: string
}

export function InteractiveDemo() {
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const simulateUserCreation = () => {
    setIsRunning(true)
    setLogs([])

    const steps: LogEntry[] = [
      { type: 'info', message: '👤 Admin fills out user creation form in Frontend' },
      { type: 'request', message: 'POST /users → Admin Backend' },
      { type: 'info', message: '✅ Admin Backend validates request' },
      { type: 'info', message: '🔐 Generating cryptographic materials...' },
      { type: 'info', message: '   • AES Key: 256-bit generated' },
      { type: 'info', message: '   • Password Hash: Argon2id' },
      { type: 'info', message: '   • CSR: Certificate Signing Request created' },
      { type: 'info', message: '   • Private Key: RSA 2048-bit generated' },
      { type: 'request', message: 'POST /sign → CA Server (with CSR)' },
      { type: 'info', message: '🔍 CA Server validates CSR' },
      { type: 'info', message: '✍️ CA Server signs certificate with root CA key' },
      { type: 'info', message: '✅ CA Server verifies signature' },
      { type: 'info', message: '💾 CA Server stores certificate in database' },
      { type: 'response', message: '← CA Server returns signed certificate' },
      { type: 'info', message: '🔍 Admin Backend verifies certificate signature' },
      { type: 'request', message: 'GET /ca-cert → CA Server' },
      { type: 'response', message: '← CA Server returns root CA certificate' },
      { type: 'request', message: 'POST /users → BMC Server' },
      { type: 'info', message: '💾 BMC Server stores user in postgres-bmc' },
      { type: 'response', message: '← BMC Server confirms user creation' },
      { type: 'info', message: '📦 Admin Backend generates zpcert package' },
      { type: 'success', message: '✅ User created successfully!' },
      { type: 'info', message: '📥 zpcert file ready for download' },
    ]

    steps.forEach((step, index) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, step])
      }, index * 600)
    })

    setTimeout(() => {
      setIsRunning(false)
    }, steps.length * 600)
  }

  const clearLog = () => {
    setLogs([])
    setIsRunning(false)
  }

  const getLogColor = (type: string) => {
    switch (type) {
      case 'request':
        return '#4EC9B0'
      case 'response':
        return '#DCDCAA'
      case 'info':
        return '#569CD6'
      case 'success':
        return '#4EC9B0'
      case 'error':
        return '#F48771'
      default:
        return '#d4d4d4'
    }
  }

  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>🎮 Interactive Demo</h2>
      <p style={{ marginBottom: '30px', color: 'var(--text-secondary)' }}>
        Simulate the user creation flow step by step.
      </p>

      <div
        style={{
          background: '#f8f9fa',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px',
        }}
      >
        <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
          <motion.button
            onClick={simulateUserCreation}
            disabled={isRunning}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: isRunning ? '#ccc' : 'var(--primary)',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              cursor: isRunning ? 'not-allowed' : 'pointer',
              fontSize: '1em',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Play size={18} />
            {isRunning ? 'Running...' : '🚀 Simulate User Creation'}
          </motion.button>
          <motion.button
            onClick={clearLog}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: '#f44336',
              color: 'white',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1em',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Trash2 size={18} />
            🗑️ Clear Log
          </motion.button>
        </div>

        <div
          style={{
            background: '#1e1e1e',
            color: '#d4d4d4',
            padding: '15px',
            borderRadius: '5px',
            fontFamily: "'Courier New', monospace",
            fontSize: '0.9em',
            maxHeight: '500px',
            overflowY: 'auto',
            minHeight: '200px',
          }}
        >
          <AnimatePresence>
            {logs.length === 0 && (
              <div style={{ color: '#569CD6', padding: '5px' }}>
                Ready to simulate user creation flow...
              </div>
            )}
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={{
                  margin: '5px 0',
                  padding: '5px',
                  color: getLogColor(log.type),
                }}
              >
                {log.message}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <InfoBox type="info" title="📝 What This Demo Shows">
        <p>This interactive demo simulates the complete user creation flow, showing:</p>
        <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
          <li>API calls between services</li>
          <li>Certificate signing process</li>
          <li>Database operations</li>
          <li>Data transformations</li>
          <li>Error handling</li>
        </ul>
      </InfoBox>
    </div>
  )
}

