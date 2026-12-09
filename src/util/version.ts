import { useSyncExternalStore } from 'react'

export type Version = 'v1' | 'v2'

const STORAGE_KEY = 'acme-version'

function load(): Version {
  if (typeof window === 'undefined') return 'v2'
  return window.localStorage.getItem(STORAGE_KEY) === 'v1' ? 'v1' : 'v2'
}

let version: Version = load()
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

export function setVersion(next: Version) {
  version = next
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // ignore storage failures
  }
  emit()
}

export function toggleVersion() {
  setVersion(version === 'v2' ? 'v1' : 'v2')
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): Version {
  return version
}

export function useVersion() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}