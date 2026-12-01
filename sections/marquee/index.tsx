import type { CSSProperties } from 'react'
import { Frame, lines, type Props } from '../../src/shared'

export default function Marquee({ settings }: Props) {
  const words = lines(settings.text)
  if (!words.length) return null
  // Duas cópias iguais correm lado a lado; cada uma repete as palavras até passar da largura da tela.
  const repeat = Math.max(2, Math.ceil(48 / words.join('').length))
  const row = Array.from({ length: repeat }, () => words).flat()
  const list = (hidden: boolean) => (
    <ul className="marquee-list" aria-hidden={hidden || undefined}>
      {row.map((word, index) => (
        <li key={index} aria-hidden={(!hidden && index >= words.length) || undefined}>
          {word}
        </li>
      ))}
    </ul>
  )

  return (
    <Frame className="marquee" settings={settings} style={{ '--speed': `${settings.speed ?? 30}s` } as CSSProperties}>
      <div className="marquee-band" data-style={settings.style ?? 'mixed'} data-size={settings.size ?? 'large'} data-direction={settings.direction ?? 'left'} data-tilt={settings.tilt === false ? undefined : ''}>
        <div className="marquee-track">
          {list(false)}
          {list(true)}
        </div>
      </div>
    </Frame>
  )
}
