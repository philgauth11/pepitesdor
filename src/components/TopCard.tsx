import Link from 'next/link'
import { TopList } from '@/lib/types'

interface Props {
  top: TopList
  featured?: boolean
}

export default function TopCard({ top, featured }: Props) {
  return (
    <Link
      href={`/top/${top.slug}`}
      className={`group bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col hover:shadow-lg hover:-translate-y-1 transition-all duration-200 hover:border-[#F5C842] ${featured ? 'md:col-span-2' : ''}`}
    >
      {/* Thumbnail */}
      <div className={`relative flex items-center justify-center bg-gradient-to-br ${top.bgGradient} ${featured ? 'h-52' : 'h-40'}`}>
        <span className={`${featured ? 'text-8xl' : 'text-6xl'}`}>{top.emoji}</span>
        <span className="absolute top-3 left-3 bg-gradient-to-r from-[#F5C842] to-[#D4A017] text-[#1A1A1A] text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wide">
          Top {top.products.length || '?'}
        </span>
        <span className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-md">
          Nouveau
        </span>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#A07810' }}>
          {top.category}
        </p>
        <h3 className="font-bold text-[#1A1A1A] leading-snug flex-1 group-hover:text-[#D4A017] transition-colors mb-4"
          style={{ fontSize: featured ? '1.1rem' : '0.95rem' }}>
          {top.title}
        </h3>
        {featured && (
          <p className="text-sm text-gray-500 mb-4 line-clamp-2">{top.excerpt}</p>
        )}
        <div className="flex items-center gap-4 text-xs text-gray-400 pt-3 border-t border-gray-100">
          <span>📅 {top.date}</span>
          <span>⏱ {top.readTime} min</span>
          <span>📦 {top.products.length} produits</span>
        </div>
      </div>
    </Link>
  )
}
