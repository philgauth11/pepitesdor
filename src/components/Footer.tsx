import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#111] text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">

        {/* Top */}
        <div className="flex flex-col md:flex-row justify-between gap-8 mb-10">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg"
                style={{ background: 'linear-gradient(135deg, #F5C842, #D4A017)' }}>
                ✨
              </div>
              <span className="font-extrabold text-[#F5C842] text-lg">Pépites d&apos;Or</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Les meilleures trouvailles Amazon.ca sélectionnées pour le marché canadien-français. Prix à jour, avis vérifiés.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Catégories</h4>
              <ul className="space-y-2 text-sm">
                {['High-Tech', 'Cuisine', 'Maison', 'Sport', 'Beauté'].map(cat => (
                  <li key={cat}>
                    <Link href={`/categorie/${cat.toLowerCase().replace('é', 'e')}`}
                      className="hover:text-[#F5C842] transition-colors">{cat}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">À propos</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/a-propos" className="hover:text-[#F5C842] transition-colors">Notre mission</Link></li>
                <li><Link href="/contact" className="hover:text-[#F5C842] transition-colors">Contact</Link></li>
                <li><Link href="/divulgation" className="hover:text-[#F5C842] transition-colors">Divulgation affilié</Link></li>
                <li><Link href="/confidentialite" className="hover:text-[#F5C842] transition-colors">Confidentialité</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Affiliate disclosure */}
        <div className="border-t border-gray-800 pt-6">
          <p className="text-xs text-gray-600 leading-relaxed mb-3">
            <strong className="text-gray-500">Divulgation :</strong> pepitesdor.ca participe au Programme Partenaires d&apos;Amazon Services LLC,
            un programme d&apos;affiliation permettant à des sites de percevoir une rémunération grâce à la création de liens vers Amazon.ca.
            En tant que Partenaire Amazon, nous réalisons un bénéfice sur les achats éligibles, sans coût supplémentaire pour vous.
          </p>
          <p className="text-xs text-gray-700">
            © {new Date().getFullYear()} Pépites d&apos;Or — Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  )
}
