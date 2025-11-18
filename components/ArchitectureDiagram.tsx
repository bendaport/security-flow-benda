'use client'

import { motion } from 'framer-motion'
import { Server, Database, Shield, Globe } from 'lucide-react'

interface ComponentProps {
  x: number
  y: number
  label: string
  subtitle: string
  port: string
  icon: React.ReactNode
  color: string
  bgColor: string
}

function ArchitectureComponent({ x, y, label, subtitle, port, icon, color, bgColor }: ComponentProps) {
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      style={{ cursor: 'pointer' }}
    >
      <rect
        x={x}
        y={y}
        width="180"
        height="120"
        rx="10"
        fill={bgColor}
        stroke={color}
        strokeWidth="3"
      />
      <foreignObject x={x + 20} y={y + 15} width="140" height="90">
        <div style={{ textAlign: 'center', color: '#333' }}>
          <div style={{ fontSize: '24px', marginBottom: '5px' }}>{icon}</div>
          <div style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '5px' }}>{label}</div>
          <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>{subtitle}</div>
          <div style={{ fontSize: '11px', color: '#888' }}>Port: {port}</div>
        </div>
      </foreignObject>
    </motion.g>
  )
}

export function ArchitectureDiagram() {
  return (
    <svg viewBox="0 0 1200 700" style={{ width: '100%', height: '100%' }}>
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
        >
          <polygon points="0 0, 10 3, 0 6" fill="#667eea" />
        </marker>
      </defs>

      {/* Frontend */}
      <ArchitectureComponent
        x={50}
        y={280}
        label="Frontend"
        subtitle="Next.js"
        port="3000"
        icon={<Globe size={24} />}
        color="#4CAF50"
        bgColor="#e8f5e9"
      />

      {/* Admin Backend */}
      <ArchitectureComponent
        x={300}
        y={280}
        label="Admin Backend"
        subtitle="FastAPI"
        port="7000"
        icon={<Server size={24} />}
        color="#2196F3"
        bgColor="#e3f2fd"
      />

      {/* CA Server */}
      <ArchitectureComponent
        x={550}
        y={100}
        label="CA Server"
        subtitle="FastAPI"
        port="8000"
        icon={<Shield size={24} />}
        color="#9C27B0"
        bgColor="#f3e5f5"
      />

      {/* BMC Server */}
      <ArchitectureComponent
        x={800}
        y={280}
        label="BMC Server"
        subtitle="FastAPI"
        port="9000"
        icon={<Server size={24} />}
        color="#2196F3"
        bgColor="#e3f2fd"
      />

      {/* postgres-admin */}
      <ArchitectureComponent
        x={300}
        y={480}
        label="postgres-admin"
        subtitle="PostgreSQL"
        port="5433"
        icon={<Database size={24} />}
        color="#FF9800"
        bgColor="#fff3e0"
      />

      {/* postgres-bmc */}
      <ArchitectureComponent
        x={800}
        y={480}
        label="postgres-bmc"
        subtitle="PostgreSQL"
        port="5432"
        icon={<Database size={24} />}
        color="#FF9800"
        bgColor="#fff3e0"
      />

      {/* Arrows */}
      <motion.line
        x1="230"
        y1="340"
        x2="300"
        y2="340"
        stroke="#667eea"
        strokeWidth="3"
        markerEnd="url(#arrowhead)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
      />
      <motion.line
        x1="450"
        y1="340"
        x2="550"
        y2="160"
        stroke="#667eea"
        strokeWidth="3"
        markerEnd="url(#arrowhead)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse', delay: 0.3 }}
      />
      <motion.line
        x1="450"
        y1="340"
        x2="800"
        y2="340"
        stroke="#667eea"
        strokeWidth="3"
        markerEnd="url(#arrowhead)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, repeat: Infinity, repeatType: 'reverse', delay: 0.6 }}
      />
      <motion.line
        x1="390"
        y1="400"
        x2="390"
        y2="480"
        stroke="#667eea"
        strokeWidth="3"
        markerEnd="url(#arrowhead)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse', delay: 0.9 }}
      />
      <motion.line
        x1="890"
        y1="400"
        x2="890"
        y2="480"
        stroke="#667eea"
        strokeWidth="3"
        markerEnd="url(#arrowhead)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse', delay: 1.2 }}
      />
    </svg>
  )
}

