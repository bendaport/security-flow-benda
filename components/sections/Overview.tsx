'use client'

import { ComponentCard } from '@/components/ComponentCard'
import { InfoBox } from '@/components/InfoBox'

export function Overview() {
  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>📋 Project Overview</h2>
      
      <InfoBox type="info" title="What is ZeroPort Admin Panel BMC?">
        <p>
          A comprehensive system for managing edge devices (CM5), provisioning users, and monitoring connections. 
          The system consists of multiple microservices working together to provide secure user management and device control.
        </p>
      </InfoBox>

      <h3 style={{ marginTop: '30px', marginBottom: '20px' }}>🏗️ System Components</h3>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '20px',
        marginBottom: '30px'
      }}>
        <ComponentCard
          title="🌐 Frontend"
          subtitle="Next.js"
          details={[
            { label: 'Port', value: '3000' },
            { label: 'Purpose', value: 'Admin panel UI for managing users, networks, sessions, and devices' },
            { label: 'Tech', value: 'React, Next.js, TypeScript' },
          ]}
          color="success"
        />
        <ComponentCard
          title="⚙️ Admin Backend"
          subtitle="FastAPI"
          details={[
            { label: 'Port', value: '7000' },
            { label: 'Purpose', value: 'Central orchestration service for admin operations' },
            { label: 'Tech', value: 'Python 3.12, FastAPI, SQLAlchemy' },
          ]}
          color="info"
        />
        <ComponentCard
          title="🔐 CA Server"
          subtitle="FastAPI"
          details={[
            { label: 'Port', value: '8000' },
            { label: 'Purpose', value: 'Certificate Authority for signing user certificates' },
            { label: 'Tech', value: 'Python, FastAPI, cryptography library' },
          ]}
          color="warning"
        />
        <ComponentCard
          title="🖥️ BMC Server"
          subtitle="FastAPI"
          details={[
            { label: 'Port', value: '9000-9001' },
            { label: 'Purpose', value: 'Device-local service for user management and session control' },
            { label: 'Tech', value: 'Python 3.12, FastAPI, SQLAlchemy' },
          ]}
          color="info"
        />
      </div>

      <h3 style={{ marginTop: '30px', marginBottom: '20px' }}>💾 Database Architecture</h3>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '20px'
      }}>
        <ComponentCard
          title="📊 postgres-admin"
          subtitle="Central Admin Database"
          details={[
            { label: 'Port', value: '5433' },
            { label: 'Purpose', value: 'Central admin panel database' },
            { label: 'Stores', value: 'Admin users, networks, sites, rules, configurations' },
          ]}
          color="warning"
        />
        <ComponentCard
          title="📊 postgres-bmc"
          subtitle="Device Database"
          details={[
            { label: 'Port', value: '5432' },
            { label: 'Purpose', value: 'Per-device local database' },
            { label: 'Stores', value: 'End users, FantomCore agent status, sessions' },
          ]}
          color="warning"
        />
        <ComponentCard
          title="📊 SQLite (CA Server)"
          subtitle="Certificate Database"
          details={[
            { label: 'Location', value: 'ca-server-data volume' },
            { label: 'Purpose', value: 'Certificate issuance tracking' },
            { label: 'Stores', value: 'Issued certificates metadata' },
          ]}
          color="warning"
        />
      </div>
    </div>
  )
}

