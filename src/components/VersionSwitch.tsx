import { toggleVersion, useVersion } from '../util/version'

/**
 * Floating button that switches the whole site between
 * Version 1 (illustrated art) and Version 2 (real photography).
 */
export default function VersionSwitch() {
  const version = useVersion()
  const isV1 = version === 'v1'

  return (
    <button
      type="button"
      onClick={toggleVersion}
      title="Switch between Version 1 (illustrated) and Version 2 (photography)"
      aria-label={`Switch to Version ${isV1 ? '2' : '1'}`}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-1.5 rounded-full border border-stone-300 bg-white/95 py-1.5 pl-1.5 pr-3.5 text-xs font-semibold text-ink shadow-lg backdrop-blur transition-colors hover:border-ink"
    >
      <span
        className={`grid h-7 w-8 place-items-center rounded-full text-[11px] font-bold transition-colors ${
          isV1 ? 'bg-ink text-cream' : 'bg-stone-100 text-stone-400'
        }`}
      >
        V1
      </span>
      <span
        className={`grid h-7 w-8 place-items-center rounded-full text-[11px] font-bold transition-colors ${
          !isV1 ? 'bg-accent text-white' : 'bg-stone-100 text-stone-400'
        }`}
      >
        V2
      </span>
      <span className="hidden sm:inline">{isV1 ? 'Illustrated' : 'Photography'}</span>
    </button>
  )
}