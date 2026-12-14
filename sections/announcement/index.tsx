import type { Store } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { lines, route, type Props } from '../../src/shared'

function payment({ payment_methods }: Store) {
  const pix = payment_methods.find((method) => method.type === 'pix')?.discount_percent
  const installments = payment_methods.find((method) => method.type === 'credit_card')?.installments?.interest_free
  return [pix ? `${pix}% off no Pix` : null, installments && installments > 1 ? `Até ${installments}x sem juros` : null].filter((text): text is string => !!text)
}

export default function Announcement({ settings, store }: Props) {
  const messages = lines(settings.messages).length ? lines(settings.messages) : payment(store)
  if (!messages.length) return null
  const ticker = settings.motion !== 'static'
  // A faixa corre em duas cópias iguais; com poucas mensagens, cada cópia repete as frases até passar da largura da tela.
  const repeat = ticker ? Math.max(1, Math.ceil(140 / messages.join('').length)) : 1
  const list = Array.from({ length: repeat }, () => messages).flat()
  const style = { '--speed': `${settings.speed ?? 40}s`, '--notice-bg': settings.background ?? undefined, '--notice-fg': settings.color ?? undefined } as CSSProperties
  const items = (hidden: boolean) => (
    <ul className="notice-list" aria-hidden={hidden || undefined}>
      {list.map((message, index) => (
        <li key={index} aria-hidden={(!hidden && index >= messages.length) || undefined}>
          {message}
        </li>
      ))}
    </ul>
  )
  const track = (
    <div className="notice-track">
      {items(false)}
      {ticker && items(true)}
    </div>
  )

  return (
    <div className="notice" data-motion={ticker ? 'ticker' : 'static'} data-only-home={settings.only_home || undefined} style={style}>
      {settings.link ? (
        <a href={route(settings.link, store.base_url)} className="notice-link">
          {track}
        </a>
      ) : (
        track
      )}
    </div>
  )
}
