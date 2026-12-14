import { RichText } from '@useyampi/store-components/rich-text'
import { Cta, Frame, Title, type Props } from '../../src/shared'

export default function Callout({ settings, store }: Props) {
  return (
    <Frame className="callout" settings={settings}>
      <div className="wrap callout-body" data-align={settings.align ?? 'center'}>
        {settings.eyebrow && <p className="eyebrow">{settings.eyebrow}</p>}
        <Title text={settings.title} outline={settings.outline} />
        {Array.isArray(settings.text) && settings.text.length > 0 && <RichText value={settings.text} />}
        <Cta label={settings.cta_label} link={settings.cta_link} storeUrl={store.base_url} />
      </div>
    </Frame>
  )
}
