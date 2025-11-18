'use client'

interface InfoBoxProps {
  type?: 'info' | 'warning' | 'success' | 'error'
  title?: string
  children: React.ReactNode
}

const typeStyles = {
  info: { bg: '#e3f2fd', border: '#2196F3' },
  warning: { bg: '#fff3e0', border: '#FF9800' },
  success: { bg: '#e8f5e9', border: '#4CAF50' },
  error: { bg: '#ffebee', border: '#f44336' },
}

export function InfoBox({ type = 'info', title, children }: InfoBoxProps) {
  const styles = typeStyles[type]

  return (
    <div
      style={{
        background: styles.bg,
        borderLeft: `4px solid ${styles.border}`,
        padding: '15px',
        margin: '20px 0',
        borderRadius: '5px',
      }}
    >
      {title && (
        <h3 style={{ color: styles.border, marginBottom: '10px' }}>{title}</h3>
      )}
      <div style={{ color: 'var(--text-primary)' }}>{children}</div>
    </div>
  )
}

