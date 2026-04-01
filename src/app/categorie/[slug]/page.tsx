import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import TopCard from '@/components/TopCard'
import { categories, topLists } from '@/lib/data'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cat = categories.find((c) => c.slug === slug)
  if (!cat) return {}
  return {
    title: `Tops ${cat.name} — Meilleurs produits Amazon.ca`,
    description: `Découvrez notre sélection des meilleurs produits ${cat.name} sur Amazon.ca. Comparatifs détaillés, prix à jour.`,
  }
}

export default async function CategoriePage({ params }: Props) {
  const { slug } = await params
  const cat = categories.find((c) => c.slug === slug)
  if (!cat) notFound()

  const tops = topLists.filter((t) => t.categorySlug === slug)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">

      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 mb-6 flex items-center gap-1.5">
        <a href="/" className="hover:text-[#D4A017]">Accueil</a>
        <span>/</span>
        <span className="text-gray-600">{cat.name}</span>
      </nav>

      {/* Header */}
      <div className="flex items-center gap-4 mb-10">
        <div className="text-5xl">{cat.emoji}</div>
        <div>
          <h1 className="text-3xl font-extrabold text-[#1A1A1A]">Tops {cat.name}</h1>
          <p className="text-gray-400 text-sm mt-1">{cat.count} comparatifs · Mis à jour régulièrement</p>
        </div>
      </div>

      {/* Grid */}
      {tops.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tops.map((top) => (
            <TopCard key={top.id} top={top} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 text-gray-400">
          <div className="text-5xl mb-4">{cat.emoji}</div>
          <p className="font-semibold text-lg mb-1">Tops à venir</p>
          <p className="text-sm">Nous préparons du contenu pour cette catégorie.</p>
        </div>
      )}
    </div>
  )
}
