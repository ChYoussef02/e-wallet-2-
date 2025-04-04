'use client'

import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

interface FreezeUserModalProps {
  userId: string
  open: boolean
  onClose: () => void
  onFreeze: (userId: string) => Promise<void>  // Accept userId as argument
}

export default function FreezeUserModal({ userId, open, onClose, onFreeze }: FreezeUserModalProps) {
  const [loading, setLoading] = useState(false)

  const handleFreeze = async () => {
    setLoading(true)
    await onFreeze(userId)  // Pass userId here
    setLoading(false)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Freeze User</DialogTitle>
          <DialogDescription>
            Are you sure you want to freeze this user’s account? They won’t be able to log in or send/receive money.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleFreeze} disabled={loading}>
            {loading ? 'Freezing...' : 'Freeze'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
