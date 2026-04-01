import Link from 'next/link'
import TopCard from '@/components/TopCard'
import { topLists, categories } from '@/lib/data'

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #2D2D2D 100%)' }} className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(212,160,23,0.15) 0%, transparent 70%)' }} />
        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 border rounded-full px-4 py-1.5 text-sm font-medium mb-6"
            style={{ background: 'rgba(212,160,23,0.12)', borderColor: 'rgba(212,160,23,0.3)', color: '#F5C842' }}>
            ✨ Mis à jour chaque semaine
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-4">
            Les meilleures <span style={{ color: '#F5C842' }}>pépites</span><br />sur Amazon.ca
          </h1>
          <p className="text-lg text-gray-400 max-w-md mx-auto mb-10">
            Des tops sélectionnés pour le marché canadien, avec les prix en temps réel.
          </p>
          <div className="flex justify-center gap-12">
            {[
              { num: '120+', label: 'Tops publiés' },
              { num: '2 400+', label: 'Produits analysés' },
              { num: '100%', label: 'Prix à jour' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-extrabold" style={{ color: '#F5C842' }}>{stat.num}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-14">

        {/* CATÉGORIES */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold flex items-center gap-3">
              <span className="block w-1 h-6 rounded-full" style={{ background: 'linear-gradient(#F5C842, #D4A017)' }} />
              Parcourir par catégorie
            </h2>
            <Link href="/categories" className="text-sm font-semibold hover:underline" style={{ color: '#A07810' }}>
              Toutes →
            </Link>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
            {categories.map(cat => (
              <Link
                key={cat.slug}
                href={`/categorie/${cat.slug}`}
                className="bg-white border border-gray-200 rounded-2xl p-4 text-center hover:border-[#F5C842] hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <div className="text-3xl mb-2">{cat.emoji}</div>
                <div className="text-xs font-bold text-gray-800">{cat.name}</div>
                <div className="text-xs text-gray-400 mt-0.5">{cat.count} tops</div>
              </Link>
            ))}
          </div>
        </section>

        {/* TOPS RÉCENTS */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold flex items-center gap-3">
              <span className="block w-1 h-6 rounded-full" style={{ background: 'linear-gradient(#F5C842, #D4A017)' }} />
              Tops récents
            </h2>
            <Link href="/tops" className="text-sm font-semibold hover:underline" style={{ color: '#A07810' }}>
              Voir tous →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topLists.map((top, i) => (
              <TopCard key={top.id} top={top} featured={i === 0} />
            ))}
          </div>
        </section>

        {/* NEWSLETTER */}
        <section
          className="rounded-3xl p-10 text-center"
          style={{ background: 'linear-gradient(135deg, #1A1A1A, #2D2D2D)' }}
        >
          <h2 className="text-2xl font-extrabold text-white mb-2">
            Ne ratez plus aucune <span style={{ color: '#F5C842' }}>pépite</span>
          </h2>
          <p className="text-gray-400 text-sm mb-6">Recevez les meilleurs tops Amazon.ca chaque semaine.</p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 bg-[#2D2D2D] border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#F5C842]"
            />
            <button
              className="font-bold text-sm px-5 py-3 rounded-xl shrink-0"
              style={{ background: 'linear-gradient(135deg, #F5C842, #D4A017)', color: '#1A1A1A' }}
            >
              S&apos;abonner
            </button>
          </div>
        </section>

      </div>
    </>
  )
}
