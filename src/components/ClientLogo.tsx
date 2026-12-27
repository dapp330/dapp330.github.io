import { useState } from 'react'

export interface Client {
  name: string
  abbr: string
  imageUrl: string
  logoPanel?: boolean
}

export function ClientLogo({ client, variant }: { client: Client; variant: 'trust' | 'portfolio' }) {
  const [failed, setFailed] = useState(false)
  if (failed)
    return (
      <div
        className={
          variant === 'trust'
            ? 'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-zinc-300 bg-zinc-50 text-[10px] font-bold uppercase tracking-wide text-zinc-400'
            : 'flex flex-col items-center gap-1.5 rounded-xl border-2 border-dashed border-white/50 bg-white/15 px-8 py-5'
        }
      >
        <span className={variant === 'portfolio' ? 'text-2xl font-bold text-white/90' : ''}>
          {client.abbr}
        </span>
        {variant === 'portfolio' && (
          <span className="text-xs font-medium text-white/75">Logo placeholder</span>
        )}
      </div>
    )
  const image = (
    <img
      src={client.imageUrl}
      alt={client.name}
      onError={() => setFailed(true)}
      className={
        variant === 'trust'
          ? 'max-h-8 max-w-[88px] object-contain'
          : client.logoPanel
            ? 'max-h-20 w-auto max-w-[200px] object-contain'
            : 'max-h-28 max-w-[80%] object-contain drop-shadow-md'
      }
    />
  )
  return variant === 'portfolio' && client.logoPanel ? (
    <div className="flex items-center justify-center rounded-2xl bg-white px-10 py-5 shadow-md ring-1 ring-black/5">
      {image}
    </div>
  ) : (
    image
  )
}
