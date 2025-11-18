'use client'

import { SchemaTable } from '@/components/SchemaTable'

export function Databases() {
  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>💾 Database Schemas</h2>

      <h3 style={{ marginTop: '30px', marginBottom: '20px' }}>📊 postgres-admin Database</h3>
      <p style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>
        Central database for admin panel operations
      </p>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '20px',
        marginBottom: '40px'
      }}>
        <SchemaTable
          name="admins"
          fields={[
            'id: int (PK)',
            'username: string (unique)',
            'hashed_password: string',
            'email: string',
            'role: string',
            'first_name, last_name: string',
            'created_at, updated_at: datetime',
          ]}
        />
        <SchemaTable
          name="networks"
          fields={[
            'id: int (PK)',
            'network_id: string (unique)',
            'name: string',
            'description: text',
            'status: string',
            'site_count, server_count, core_count: int',
          ]}
        />
        <SchemaTable
          name="sites"
          fields={[
            'id: int (PK)',
            'site_id: string (unique)',
            'network_id: string',
            'name: string',
            'lat, lon: float',
            'country: string(2)',
          ]}
        />
        <SchemaTable
          name="role_groups"
          fields={[
            'id: int (PK)',
            'role_group_id: string (unique)',
            'network_id: string',
            'name: string',
            'parent_group_id: string (nullable)',
          ]}
        />
        <SchemaTable
          name="connection_rules"
          fields={[
            'id: int (PK)',
            'rule_id: string (unique)',
            'type: string (allow/block)',
            'scope: string (network/group)',
            'time_ranges: JSON',
            'locations: JSON',
          ]}
        />
        <SchemaTable
          name="behavior_rules"
          fields={[
            'id: int (PK)',
            'rule_id: string (unique)',
            'text: text',
            'enabled: boolean',
            'action_flow: JSON',
          ]}
        />
        <SchemaTable
          name="user_metadata"
          fields={[
            'id: int (PK)',
            'user_id: string (unique)',
            'owner_admin: string (nullable)',
          ]}
        />
        <SchemaTable
          name="integration_configs"
          fields={[
            'id: int (PK)',
            'config_id: string (unique)',
            'recordings_config: JSON',
            'logs_config: JSON',
            'notifications_config: JSON',
          ]}
        />
      </div>

      <h3 style={{ marginTop: '30px', marginBottom: '20px' }}>📊 postgres-bmc Database</h3>
      <p style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>
        Per-device database for edge device operations
      </p>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '20px',
        marginBottom: '40px'
      }}>
        <SchemaTable
          name="users"
          fields={[
            'id: int (PK)',
            'username: string (unique)',
            'email: string (unique)',
            'full_name: string (nullable)',
            'aes_key: string (encrypted)',
            'groups: JSON array',
            'rules: JSON array',
            'created_at, updated_at: datetime',
          ]}
        />
        <SchemaTable
          name="fantomcore"
          fields={[
            'id: int (PK)',
            'fcore_id: string (unique)',
            'bmc_id: int',
            'status: string',
            'session_id: string (nullable)',
            'session_status: string (nullable)',
            'session_start_time: string (nullable)',
            'session_user_id: string (nullable)',
            'last_seen_at: datetime',
          ]}
        />
      </div>

      <h3 style={{ marginTop: '30px', marginBottom: '20px' }}>📊 CA Server SQLite Database</h3>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '20px'
      }}>
        <SchemaTable
          name="issued_certificates"
          fields={[
            'id: int (PK)',
            'serial_number: string (unique)',
            'subject: string',
            'not_before, not_after: datetime',
            'status: string',
            'pem_cert: text',
            'created_at: datetime',
          ]}
        />
      </div>
    </div>
  )
}

