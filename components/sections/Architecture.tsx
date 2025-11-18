'use client'

import { ArchitectureDiagram } from '@/components/ArchitectureDiagram'
import { InfoBox } from '@/components/InfoBox'

export function Architecture() {
  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>🏛️ System Architecture</h2>
      
      <div style={{ 
        width: '100%', 
        height: '600px', 
        background: '#f8f9fa',
        borderRadius: '10px',
        marginBottom: '30px',
        border: '2px solid var(--border-color)',
        overflow: 'auto',
      }}>
        <ArchitectureDiagram />
      </div>

      <InfoBox type="info" title="🔄 Data Flow">
        <ol style={{ marginLeft: '20px', lineHeight: '1.8' }}>
          <li><strong>Frontend → Admin Backend:</strong> User interactions trigger API calls</li>
          <li><strong>Admin Backend → CA Server:</strong> Certificate signing requests for new users</li>
          <li><strong>Admin Backend → BMC Server:</strong> User provisioning and session management</li>
          <li><strong>Admin Backend → postgres-admin:</strong> Stores admin panel metadata and configurations</li>
          <li><strong>BMC Server → postgres-bmc:</strong> Stores device-local user data and session info</li>
        </ol>
      </InfoBox>
    </div>
  )
}

