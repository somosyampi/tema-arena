import { Rating } from '@useyampi/store-components/rating'
import type { ReviewValue } from '@useyampi/storefront-core/model'
import type { CSSProperties } from 'react'
import { Frame, Head, type Props } from '../../src/shared'

const EXAMPLES: ReviewValue[] = [1, 2, 3].map((id) => ({
  id: -id,
  rating: 5,
  name: 'Nome do cliente',
  message: 'O depoimento de quem comprou aparece aqui, com a nota que deu ao produto.',
  created_at: { date: '' },
  product: null,
}))

export default function Testimonials({ settings, preview }: Props) {
  const reviews: ReviewValue[] = settings.reviews.length || !preview ? settings.reviews : EXAMPLES
  if (!reviews.length) return null

  return (
    <Frame className="testimonials" settings={settings} style={{ '--visible': settings.visible ?? 3 } as CSSProperties}>
      <div className="wrap">
        <Head eyebrow={settings.eyebrow} title={settings.title} />
        <ul className="quotes">
          {reviews.map((review) => (
            <li key={review.id} className="quote">
              <Rating value={review.rating} />
              <blockquote>{review.message}</blockquote>
              <p className="quote-by">
                <strong>{review.name}</strong>
                {review.product && <a href={`/${review.product.slug}/p`}>{review.product.name}</a>}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}
