import { RichText } from '@useyampi/store-components/rich-text'
import { Frame, Icon, type Props, type Settings } from '../../src/shared'

export default function Perks({ settings }: Props) {
  const items = settings.items as Settings[]
  if (!items.length) return null

  return (
    <Frame className="perks" settings={settings}>
      <ul className="wrap perk-list" data-layout={settings.layout ?? 'strip'}>
        {items.map((item, index) => (
          <li key={index} className="perk">
            <Icon name={item.icon} className="perk-icon" />
            <span>
              <RichText value={item.text ?? []} inline />
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}
