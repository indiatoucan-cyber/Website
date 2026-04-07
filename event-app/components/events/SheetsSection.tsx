'use client'
import { useState } from 'react'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { uploadSheet } from '@/lib/sheets'
import { useAuth } from '@/hooks/useAuth'
import type { Sheet } from '@/types'

export default function SheetsSection({ eventId, sheets }: { eventId: string; sheets: Sheet[] }) {
  const { firebaseUser } = useAuth()
  const [uploading, setUploading] = useState(false)

  async function handleUpload() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.pdf,.xlsx,.xls,.csv,.docx'
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file || !firebaseUser) return
      const quoteStr = prompt('Enter the quote amount for this sheet (₹), or 0 if none:')
      const quote = quoteStr ? Number(quoteStr) : 0
      setUploading(true)
      try {
        await uploadSheet(eventId, file, isNaN(quote) ? 0 : quote, firebaseUser.uid)
      } finally {
        setUploading(false)
      }
    }
    input.click()
  }

  return (
    <Card>
      <CardHeader title="Production & Vendor Sheets" icon="📄" action={<Button variant="add" onClick={handleUpload} disabled={uploading}>{uploading ? 'Uploading...' : '+ Upload'}</Button>} />
      <CardBody>
        {sheets.length === 0 && <p className="text-xs" style={{ color: 'var(--text-dim)' }}>No sheets uploaded yet.</p>}
        {sheets.map((sheet) => (
          <div key={sheet.id} className="flex items-center justify-between px-3.5 py-3 rounded-xl border mb-2 last:mb-0" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0" style={{ background: 'var(--gold-dim)', border: '1px solid var(--gold-border)' }}>📎</div>
              <div className="min-w-0">
                <a href={sheet.fileUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:underline block truncate" style={{ color: 'var(--text)' }}>{sheet.fileName}</a>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>{sheet.fileSizeKb} KB · {sheet.uploadedAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</div>
              </div>
            </div>
            {sheet.quote > 0 && (
              <span className="font-head font-black text-sm tracking-tight flex-shrink-0 ml-3" style={{ color: 'var(--gold)' }}>₹{sheet.quote.toLocaleString('en-IN')}</span>
            )}
          </div>
        ))}
      </CardBody>
    </Card>
  )
}
