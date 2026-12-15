'use client'

import { setMotion, useMotion } from '@/lib/motion'

/** 猫を含むすべての装飾アニメーションを止める・再開する。選択は localStorage に保存する。 */
export function MotionToggle({ stop, play }: { stop: string; play: string }) {
  const on = useMotion()
  const label = on === false ? play : stop
  return (
    <button
      type="button"
      onClick={() => setMotion(on === false)}
      aria-label={label}
      aria-pressed={on === false}
      title={label}
      className="inline-flex size-11 items-center justify-center text-muted transition-colors duration-200 hover:text-ink"
    >
      {on === null ? (
        <span className="block size-4" aria-hidden="true" />
      ) : (
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
          {on ? (
            <>
              <rect x="4" y="3" width="2.4" height="10" />
              <rect x="9.6" y="3" width="2.4" height="10" />
            </>
          ) : (
            <path d="M5 3 L13 8 L5 13 Z" />
          )}
        </svg>
      )}
    </button>
  )
}
