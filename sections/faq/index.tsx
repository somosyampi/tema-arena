import { RichText } from '@useyampi/store-components/rich-text'
import { Frame, Head, type Props, type Settings } from '../../src/shared'

export default function Faq({ settings }: Props) {
  const items = (settings.items as Settings[]).filter((item) => item.question)
  if (!items.length) return null

  return (
    <Frame className="faq" settings={settings}>
      <div className="wrap faq-grid" data-layout={settings.layout ?? 'split'}>
        <Head eyebrow={settings.eyebrow} title={settings.title} text={settings.text} />
        <div className="faq-list">
          {items.map((item, index) => (
            <details key={index} className="faq-item" open={(settings.open_first && index === 0) || undefined}>
              <summary>
                <span className="faq-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="faq-question">{item.question}</span>
              </summary>
              {Array.isArray(item.answer) && item.answer.length > 0 && <RichText value={item.answer} />}
            </details>
          ))}
        </div>
      </div>
    </Frame>
  )
}
