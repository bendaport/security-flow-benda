'use client'

import { motion } from 'framer-motion'
import { FlowStep } from '@/components/FlowStep'
import { InfoBox } from '@/components/InfoBox'

export function UserCreationFlow() {
  const steps = [
    {
      step: 1,
      title: 'Admin Creates User via Frontend',
      content: (
        <div>
          <p>Admin fills out user creation form with:</p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>Username</li>
            <li>Email</li>
            <li>Full Name</li>
            <li>Password</li>
            <li>Network assignment</li>
          </ul>
          <code style={{ display: 'block', marginTop: '10px', padding: '5px', background: '#f0f0f0', borderRadius: '3px' }}>
            POST /users → Admin Backend
          </code>
        </div>
      ),
    },
    {
      step: 2,
      title: 'Admin Backend Validates Request',
      content: <p>Validates input data, checks permissions, prepares user creation payload.</p>,
    },
    {
      step: 3,
      title: 'Generate Cryptographic Materials',
      content: (
        <div>
          <p>Admin Backend generates:</p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li><strong>AES Key:</strong> 256-bit encryption key for user</li>
            <li><strong>Password Hash:</strong> Argon2id hash of user password</li>
            <li><strong>CSR (Certificate Signing Request):</strong> Request for user certificate</li>
            <li><strong>Private Key:</strong> RSA 2048-bit key pair</li>
          </ul>
        </div>
      ),
    },
    {
      step: 4,
      title: 'Request Certificate Signing',
      content: (
        <div>
          <p>Admin Backend sends CSR to CA Server:</p>
          <code style={{ display: 'block', marginTop: '10px', padding: '5px', background: '#f0f0f0', borderRadius: '3px' }}>
            POST http://ca-server:8000/sign
          </code>
          <p style={{ marginTop: '10px' }}>CA Server:</p>
          <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
            <li>Validates CSR</li>
            <li>Signs certificate with root CA private key</li>
            <li>Verifies signature is valid</li>
            <li>Stores certificate metadata in SQLite database</li>
            <li>Returns signed certificate</li>
          </ul>
        </div>
      ),
    },
    {
      step: 5,
      title: 'Verify Signed Certificate',
      content: (
        <div>
          <p>Admin Backend verifies the certificate:</p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>Checks issuer matches CA subject</li>
            <li>Validates cryptographic signature</li>
            <li>Ensures certificate is properly signed by CA</li>
          </ul>
        </div>
      ),
    },
    {
      step: 6,
      title: 'Retrieve CA Certificate',
      content: (
        <div>
          <p>Admin Backend retrieves root CA certificate:</p>
          <code style={{ display: 'block', marginTop: '10px', padding: '5px', background: '#f0f0f0', borderRadius: '3px' }}>
            GET http://ca-server:8000/ca-cert
          </code>
          <p style={{ marginTop: '10px' }}>This will be included in the zpcert package for certificate validation.</p>
        </div>
      ),
    },
    {
      step: 7,
      title: 'Provision User to BMC Server',
      content: (
        <div>
          <p>Admin Backend sends user data to BMC Server:</p>
          <code style={{ display: 'block', marginTop: '10px', padding: '5px', background: '#f0f0f0', borderRadius: '3px' }}>
            POST http://bmc-server:9000/users
          </code>
          <p style={{ marginTop: '10px' }}>Payload includes:</p>
          <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
            <li>Username, email, full_name</li>
            <li>Password hash</li>
            <li>Encrypted AES key</li>
            <li>Signed identity certificate</li>
            <li>CA certificate</li>
            <li>Private key</li>
          </ul>
        </div>
      ),
    },
    {
      step: 8,
      title: 'BMC Server Stores User',
      content: (
        <div>
          <p>BMC Server:</p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>Stores user in <code>postgres-bmc</code> database</li>
            <li>Encrypts sensitive data</li>
            <li>Returns success status</li>
          </ul>
        </div>
      ),
    },
    {
      step: 9,
      title: 'Generate zpcert Package',
      content: (
        <div>
          <p>Admin Backend creates zpcert (ZeroPort Certificate) package containing:</p>
          <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
            <li>Username and password hash</li>
            <li>Network assignments with AES keys</li>
            <li>Signed identity certificate (CA-signed)</li>
            <li>Private key</li>
            <li>Root CA certificate</li>
          </ul>
        </div>
      ),
    },
    {
      step: 10,
      title: 'Return Response to Frontend',
      content: (
        <div>
          <p>Admin Backend returns user creation response with zpcert file for download.</p>
          <div style={{ marginTop: '10px' }}>
            <InfoBox type="success">
              ✅ User successfully created with CA-signed certificate!
            </InfoBox>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: 'var(--primary)' }}>👤 User Creation Flow</h2>
      <p style={{ marginBottom: '30px', color: 'var(--text-secondary)' }}>
        This demonstrates the complete flow when creating a new user in the admin panel.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {steps.map((step, index) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <FlowStep step={step.step} title={step.title}>
              {step.content}
            </FlowStep>
          </motion.div>
        ))}
      </div>

      <InfoBox type="warning" title="🔐 Security Notes" style={{ marginTop: '30px' }}>
        <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
          <li>All certificates are cryptographically verified before inclusion</li>
          <li>Private keys never leave the system in plaintext</li>
          <li>CA signing ensures certificate authenticity</li>
          <li>Each user gets a unique certificate signed by the root CA</li>
        </ul>
      </InfoBox>
    </div>
  )
}

