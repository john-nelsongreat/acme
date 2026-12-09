import { useToasts } from '../util/toast'

export default function Toaster() {
  const toasts = useToasts()

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="animate-toast-in rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream shadow-lg"
        >
          {toast.message}
        </div>
      ))}
    </div>
  )
}