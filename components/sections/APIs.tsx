'use client'

import { APIEndpoint } from '@/components/APIEndpoint'

export function APIs() {
  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>🔌 API Endpoints</h2>

      <h3 style={{ marginTop: '30px', marginBottom: '20px' }}>Admin Backend APIs (Port 7000)</h3>

      <h4 style={{ marginTop: '20px', marginBottom: '10px', color: 'var(--text-secondary)' }}>
        Authentication
      </h4>
      <APIEndpoint method="POST" path="/auth/login" description="Admin login" />
      <APIEndpoint method="GET" path="/auth/me" description="Get current admin user" />
      <APIEndpoint method="GET" path="/auth/exists" description="Check if admin exists" />

      <h4 style={{ marginTop: '20px', marginBottom: '10px', color: 'var(--text-secondary)' }}>Users</h4>
      <APIEndpoint method="GET" path="/users" description="List all users" />
      <APIEndpoint method="POST" path="/users" description="Create new user (triggers CA signing)" />
      <APIEndpoint method="PUT" path="/users/{id}" description="Update user" />
      <APIEndpoint method="DELETE" path="/users/{id}" description="Delete user" />

      <h4 style={{ marginTop: '20px', marginBottom: '10px', color: 'var(--text-secondary)' }}>
        Sessions & Connections
      </h4>
      <APIEndpoint method="GET" path="/sessions" description="List all sessions" />
      <APIEndpoint method="POST" path="/sessions/{id}/terminate" description="Terminate session" />

      <h4 style={{ marginTop: '20px', marginBottom: '10px', color: 'var(--text-secondary)' }}>
        Networks & Infrastructure
      </h4>
      <APIEndpoint method="GET" path="/networks" description="List networks" />
      <APIEndpoint method="GET" path="/sites" description="List sites" />
      <APIEndpoint method="GET" path="/clusters" description="List clusters" />
      <APIEndpoint method="GET" path="/servers" description="List servers" />
      <APIEndpoint method="GET" path="/cores" description="List cores" />

      <h4 style={{ marginTop: '20px', marginBottom: '10px', color: 'var(--text-secondary)' }}>
        Rules & Configurations
      </h4>
      <APIEndpoint method="GET" path="/role-groups" description="List role groups" />
      <APIEndpoint method="GET" path="/connection-rules" description="List connection rules" />
      <APIEndpoint method="GET" path="/behavior-rules" description="List behavior rules" />
      <APIEndpoint method="GET" path="/integrations" description="Get integration configs" />

      <h3 style={{ marginTop: '40px', marginBottom: '20px' }}>CA Server APIs (Port 8000)</h3>
      <APIEndpoint method="GET" path="/health" description="Health check" />
      <APIEndpoint method="GET" path="/ca-cert" description="Get root CA certificate" />
      <APIEndpoint method="POST" path="/sign" description="Sign a certificate (CSR → Certificate)" />
      <APIEndpoint method="GET" path="/certs" description="List issued certificates" />
      <APIEndpoint method="GET" path="/certs/{serial_number}" description="Get certificate details" />

      <h3 style={{ marginTop: '40px', marginBottom: '20px' }}>BMC Server APIs (Port 9000)</h3>
      <APIEndpoint method="GET" path="/health/live" description="Health check" />
      <APIEndpoint method="GET" path="/users" description="List users on device" />
      <APIEndpoint method="POST" path="/users" description="Create user on device" />
      <APIEndpoint method="GET" path="/sessions" description="List active sessions" />
      <APIEndpoint method="POST" path="/sessions/terminate" description="Terminate session" />
    </div>
  )
}

