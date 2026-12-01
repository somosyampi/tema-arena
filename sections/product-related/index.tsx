import { Cards } from '../../src/card'
import { RailControls } from '../../src/rail'
import { Frame, Head, Hint, type Props } from '../../src/shared'

export default function ProductRelated({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const products = model.product.similars
  if (!products.length) return preview && <Hint>Este produto não tem produtos relacionados. A seção aparece nos que têm.</Hint>
  const rail = settings.layout !== 'grid'

  return (
    <Frame className="shelf related" settings={settings}>
      <div className="wrap" data-rail={rail || undefined}>
        <div className="head-row">
          <Head eyebrow={settings.eyebrow} title={settings.title} />
          {rail && <RailControls />}
        </div>
        <Cards products={products} settings={model.settings} sizes="(min-width: 1200px) 340px, (min-width: 700px) 24vw, 72vw" rail={rail} />
      </div>
    </Frame>
  )
}
