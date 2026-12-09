import { useVersion } from '../util/version'
import type { Product } from '../types'

type Props = {
  product: Product
  className?: string
  eager?: boolean
}

/**
 * Renders the product image for the active site version:
 * v1 = hand-illustrated SVG art, v2 = real photography.
 */
export default function ProductImage({ product, className = '', eager = false }: Props) {
  const version = useVersion()
  const src = version === 'v1' ? product.art : product.image

  return (
    <img
      src={src}
      alt={product.name}
      loading={eager ? 'eager' : 'lazy'}
      className={className}
    />
  )
}