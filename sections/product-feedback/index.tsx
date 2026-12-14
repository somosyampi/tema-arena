import { Questions } from '@useyampi/store-components/questions'
import { Reviews } from '@useyampi/store-components/reviews'
import { Frame, Hint, type Props } from '../../src/shared'

export default function ProductFeedback({ settings, model, preview }: Props) {
  if (model.page !== 'product') return null
  const { rated, questions } = model.product
  const reviews = rated && rated.ratings.total > 0 && <Reviews {...rated} visible={settings.visible ?? 4} />
  const asked = questions.length > 0 && <Questions questions={questions} />
  if (!reviews && !asked) return preview && <Hint>Este produto ainda não tem avaliações nem dúvidas. A seção aparece quando ele tiver.</Hint>

  return (
    <Frame className="feedback" settings={settings}>
      <div className="wrap">
        {reviews}
        {asked}
      </div>
    </Frame>
  )
}
