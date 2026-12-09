import { useSyncExternalStore } from 'react'
import type { CartItem, Product } from '../types'

const STORAGE_KEY = 'acme-cart'

function load(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as CartItem[]) : []
  } catch {
    return []
  }
}

let cart: CartItem[] = load()
const listeners = new Set<() => void>()

function persist() {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  } catch {
    // storage may be unavailable; the in-memory cart still works
  }
}

function emit() {
  persist()
  listeners.forEach((listener) => listener())
}

export function addToCart(product: Product, quantity = 1) {
  const existing = cart.find((item) => item.id === product.id)
  cart = existing
    ? cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
          : item,
      )
    : [...cart, { ...product, quantity: Math.max(1, Math.min(99, quantity)) }]
  emit()
}

export function removeFromCart(productId: number) {
  const existing = cart.find((item) => item.id === productId)
  cart =
    existing && existing.quantity > 1
      ? cart.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
        )
      : cart.filter((item) => item.id !== productId)
  emit()
}

export function deleteFromCart(productId: number) {
  cart = cart.filter((item) => item.id !== productId)
  emit()
}

export function setQuantity(productId: number, quantity: number) {
  const next = Math.max(1, Math.min(99, quantity))
  cart = cart.map((item) =>
    item.id === productId ? { ...item, quantity: next } : item,
  )
  emit()
}

export function clearCart() {
  cart = []
  emit()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): CartItem[] {
  return cart
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      cart = load()
      listeners.forEach((listener) => listener())
    }
  })
}

export function useCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return {
    items,
    cart: items.map((item) => ({ ...item, subtotal: item.price * item.quantity })),
    cartCount: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
  }
}