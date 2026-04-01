import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import ProductCard from '@/components/ProductCard'
import { topLists } from '@/lib/data'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return topLists.map((top) => ({ slug: top.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const top = topLists.find((t) => t.slug === slug)
  if (!top) return {}
  return {
    title: top.title,
    description: top.excerpt,
    openGraph: {
      title: top.title,
      description: top.excerpt,
      type: 'article',
    },
  }
}

export default async function TopPage({ params }: Props) {
  const { slug } = await params
  const top = topLists.find((t) => t.slug === slug)
  if (!top) notFound()

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">

      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 mb-6 flex items-center gap-1.5">
        <a href="/" className="hover:text-[#D4A017]">Accueil</a>
        <span>/</span>
        <a href={`/categorie/${top.categorySlug}`} className="hover:text-[#D4A017]">{top.category}</a>
        <span>/</span>
        <span className="text-gray-600 truncate max-w-xs">{top.title}</span>
      </nav>

      {/* Hero de l'article */}
      <div className={`rounded-3xl bg-gradient-to-br ${top.bgGradient} flex items-center justify-center mb-8 relative overflow-hidden`} style={{ height: 220 }}>
        <span className="text-9xl">{top.emoji}</span>
        <span className="absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wide"
          style={{ background: 'linear-gradient(135deg, #F5C842, #D4A017)', color: '#1A1A1A' }}>
          Top {top.products.length}
        </span>
      </div>

      {/* Meta */}
      <div className="mb-2">
        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#A07810' }}>
          {top.category}
        </span>
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A1A] leading-tight mb-3">
        {top.title}
      </h1>
      <p className="text-gray-500 mb-4">{top.excerpt}</p>
      <div className="flex items-center gap-4 text-sm text-gray-400 pb-6 border-b border-gray-200 mb-8">
        <span>📅 {top.date}</span>
        <span>⏱ {top.readTime} min de lecture</span>
        <span>📦 {top.products.length} produits comparés</span>
      </div>

      {/* Produits */}
      {top.products.length > 0 ? (
        <div className="space-y-6">
          {top.products.map((product, i) => (
            <ProductCard key={product.id} product={product} rank={i + 1} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-gray-400">
          <div className="text-5xl mb-4">🚧</div>
          <p className="font-semibold">Contenu en cours de rédaction…</p>
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-12 p-4 bg-gray-50 rounded-xl border border-gray-100 text-xs text-gray-400">
        <strong>Divulgation :</strong> Certains liens sur cette page sont des liens affiliés Amazon. Si vous achetez via ces liens, nous touchons une petite commission, sans coût supplémentaire pour vous. Cela nous permet de maintenir ce site gratuitement.
      </div>
    </div>
  )
}
