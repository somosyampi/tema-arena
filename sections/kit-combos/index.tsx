import { Combos } from '@useyampi/store-components/combos'
import { Frame, Hint, type Props } from '../../src/shared'

export default function KitCombos({ settings, model, preview }: Props) {
  if (model.page !== 'landing') return null
  if (!model.product.combos.length) return preview && <Hint>Este produto não tem compre junto. A seção aparece quando ele tiver.</Hint>

  return (
    <Frame className="combos-section" settings={{ spacing: 'medium' }}>
      <div className="wrap">
        <Combos combos={model.product.combos} labels={settings.title ? { title: settings.title } : undefined} />
      </div>
    </Frame>
  )
}
