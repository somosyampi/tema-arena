import { RichText } from '@useyampi/store-components/rich-text'
import { Frame, type Props } from '../../src/shared'

export default function Text({ settings }: Props) {
  if (!Array.isArray(settings.text) || !settings.text.length) return null

  return (
    <Frame className="text" settings={settings}>
      <div className="wrap text-body" data-align={settings.align ?? 'center'} data-narrow={settings.narrow || undefined}>
        <RichText value={settings.text} />
      </div>
    </Frame>
  )
}
