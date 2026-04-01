import { Product } from '@/lib/types'

interface Props {
  product: Product
  rank: number
}

export default function ProductCard({ product, rank }: Props) {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">

      {/* Header bar */}
      <div className="flex items-center justify-between px-5 py-3 text-sm font-semibold"
        style={{ background: 'linear-gradient(135deg, #1A1A1A, #2D2D2D)', color: '#F5C842' }}>
        <span>#{rank} — {product.badge ?? 'Recommandé'}</span>
        <span className="bg-[#F5C842] text-[#1A1A1A] text-xs font-bold px-3 py-1 rounded-md">
          #{rank}
        </span>
      </div>

      <div className="p-6 grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-6 items-start">

        {/* Image */}
        <div className="bg-[#F9F7F0] rounded-xl flex items-center justify-center h-44 text-7xl shrink-0">
          {product.emoji}
        </div>

        {/* Info */}
        <div>
          <h3 className="text-lg font-bold text-[#1A1A1A] leading-snug mb-2">
            {product.name}
          </h3>

          {/* Stars */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[#D4A017] text-base">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</span>
            <span className="font-bold text-sm">{product.rating}</span>
            <span className="text-gray-400 text-sm">({product.reviewCount.toLocaleString('fr-CA')} avis)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-1">
            <span className="text-3xl font-extrabold text-red-600">
              {product.price.toLocaleString('fr-CA', { style: 'currency', currency: 'CAD' })}
            </span>
            {product.oldPrice && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  {product.oldPrice.toLocaleString('fr-CA', { style: 'currency', currency: 'CAD' })}
                </span>
                <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded">
                  -{discount}%
                </span>
              </>
            )}
          </div>
          <p className="text-xs text-gray-400 mb-4 flex items-center gap-1">
            <span>🔄</span> Prix mis à jour {product.priceUpdatedAt}
          </p>

          {/* Pros / Cons */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="bg-green-50 rounded-xl p-3">
              <p className="text-xs font-bold text-green-800 mb-1.5">Points forts</p>
              <ul className="space-y-1">
                {product.pros.map((p, i) => (
                  <li key={i} className="text-xs text-gray-700 before:content-['✓_'] before:text-green-600 before:font-bold">{p}</li>
                ))}
              </ul>
            </div>
            <div className="bg-orange-50 rounded-xl p-3">
              <p className="text-xs font-bold text-orange-800 mb-1.5">Points faibles</p>
              <ul className="space-y-1">
                {product.cons.map((c, i) => (
                  <li key={i} className="text-xs text-gray-700 before:content-['✗_'] before:text-orange-500 before:font-bold">{c}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA */}
          <a
            href={product.amazonUrl}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center gap-2 font-bold text-sm px-5 py-3 rounded-xl transition-all hover:-translate-y-0.5"
            style={{ background: 'linear-gradient(135deg, #F5C842, #D4A017)', color: '#1A1A1A', boxShadow: '0 2px 10px rgba(212,160,23,0.3)' }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
              <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
            </svg>
            Voir sur Amazon.ca
          </a>
        </div>
      </div>
    </div>
  )
}
