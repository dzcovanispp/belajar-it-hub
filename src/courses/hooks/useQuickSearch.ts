import { useSyncExternalStore } from 'react'

/**
 * Open/closed state of the Quick Search modal, held in one place. Used by
 * the home hero button and the QuickSearch modal (mounted in App), so the
 * components do not thread props through each other.
 */
let open = false
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

export const quickSearch = {
  open() {
    if (open) return
    open = true
    emit()
  },
  close() {
    if (!open) return
    open = false
    emit()
  },
  toggle() {
    open = !open
    emit()
  },
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useQuickSearchOpen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => open,
    () => open,
  )
}
