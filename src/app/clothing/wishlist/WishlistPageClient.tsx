'use client'

import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowLeft, Lock, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { clothingItems, getClothingItem } from '@/data/clothing'

type WishlistEntryRow = {
  id: string
  email: string
  name: string | null
  createdAt: string
}

export default function ClothingWishlistAdminPage() {
  const searchParams = useSearchParams()
  const itemSlug = searchParams.get('item') || clothingItems[0]?.slug || 'zip-up'
  const item = getClothingItem(itemSlug) ?? clothingItems[0]

  const [count, setCount] = useState(0)
  const [entries, setEntries] = useState<WishlistEntryRow[]>([])
  const [adminUnlocked, setAdminUnlocked] = useState(false)
  const [adminPassword, setAdminPassword] = useState('')
  const [adminError, setAdminError] = useState('')

  const loadAdminList = useCallback(async () => {
    if (!item) return false
    const response = await fetch(`/api/clothing/wishlist?slug=${encodeURIComponent(item.slug)}`, {
      cache: 'no-store',
    })
    const result = (await response.json().catch(() => ({ ok: false }))) as {
      ok: boolean
      admin?: boolean
      count?: number
      entries?: WishlistEntryRow[]
      message?: string
    }
    if (typeof result.count === 'number') setCount(result.count)
    if (!response.ok || !result.ok || !result.admin || !result.entries) {
      setAdminUnlocked(false)
      return false
    }
    setEntries(result.entries)
    setCount(result.entries.length)
    setAdminUnlocked(true)
    setAdminError('')
    return true
  }, [item])

  // The session lives in an httpOnly cookie; ask the server whether it is still valid.
  useEffect(() => {
    void loadAdminList()
  }, [loadAdminList])

  const onUnlockAdmin = async (event: FormEvent) => {
    event.preventDefault()
    const response = await fetch('/api/clothing/wishlist/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: adminPassword }),
    })
    const result = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string }
    setAdminPassword('')
    if (!response.ok || !result.ok) {
      setAdminError(result.message || 'Unable to unlock the subscriber list.')
      return
    }
    const ok = await loadAdminList()
    if (!ok) setAdminError('Unable to load subscriber list.')
  }

  const onLockAdmin = async () => {
    await fetch('/api/clothing/wishlist/admin', { method: 'DELETE' }).catch(() => undefined)
    setAdminUnlocked(false)
    setEntries([])
  }

  const itemTitle = useMemo(() => item?.name ?? 'Zip-Up', [item])

  if (!item) {
    return null
  }

  return (
    <div className="min-h-screen py-12 lg:py-20">
      <div className="container max-w-3xl">
        <Button asChild variant="ghost" size="sm" className="mb-8 text-muted-foreground hover:text-foreground">
          <Link href={`/clothing/${item.slug}`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to {itemTitle}
          </Link>
        </Button>

        <div className="glass-panel overflow-hidden p-8 md:p-10">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold md:text-3xl">Wishlist subscribers</h1>
              <p className="mt-2 text-muted-foreground">
                Admin view for {itemTitle} drop notifications.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-background/40 px-3 py-1 text-sm text-muted-foreground">
                <Users className="h-4 w-4 text-foreground" />
                {count} {count === 1 ? 'person' : 'people'} on the list
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-background/20 p-5">
              <div className="mb-4 flex items-center gap-2">
                <Lock className="h-4 w-4 text-foreground" />
                <h2 className="text-lg font-semibold">Subscriber list</h2>
              </div>

              {!adminUnlocked ? (
                <form onSubmit={onUnlockAdmin} className="flex flex-col gap-3 sm:flex-row">
                  <Input
                    type="password"
                    autoComplete="current-password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Admin password"
                    className="border-white/15 bg-background/40"
                  />
                  <Button type="submit" variant="outline" className="border-white/15 bg-background/30">
                    View emails
                  </Button>
                </form>
              ) : (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="mb-4 text-muted-foreground"
                  onClick={() => void onLockAdmin()}
                >
                  Lock list
                </Button>
              )}

              {adminError ? <p className="mt-3 text-sm text-red-400">{adminError}</p> : null}

              {adminUnlocked ? (
                entries.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No emails yet.</p>
                ) : (
                  <ul className="max-h-[28rem] space-y-2 overflow-y-auto pr-1">
                    {entries.map((entry) => (
                      <li
                        key={entry.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-background/30 px-4 py-3 text-sm"
                      >
                        <div>
                          <p className="font-medium text-foreground">{entry.email}</p>
                          {entry.name ? <p className="text-muted-foreground">{entry.name}</p> : null}
                        </div>
                        <time className="text-xs text-muted-foreground">
                          {new Date(entry.createdAt).toLocaleString()}
                        </time>
                      </li>
                    ))}
                  </ul>
                )
              ) : (
                <p className="text-sm text-muted-foreground">
                  Enter the admin password to view emails for drop notifications.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
