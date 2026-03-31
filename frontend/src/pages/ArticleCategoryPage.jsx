import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { getArticles } from '../services/articleApi'

const localArticles = [
  {
    id: 101,
    slug: 'nouvelle-alliance-competitive-pour-2025',
    title: 'Nouvelle alliance compétitive pour 2025',
    tag: 'Actualité',
    chapo:
      'Les plus grandes équipes se préparent à un tournoi inédit avec des enjeux financiers et un format qui promet de bouleverser la scène esport.',
    image:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 102,
    slug: 'meteo-du-week-end-28-et-29-mars-un-changement-a-lheure-dete-sous-un-air-frais',
    title: 'Météo du week-end 28 et 29 mars : un changement à l’heure d’été sous un air frais',
    tag: 'Actualité',
    chapo:
      'Un air frais accompagne l’arrivée du passage à l’heure d’été, avec des averses et un thermomètre qui peine à grimper en fin de semaine.',
    image:
      'https://images.unsplash.com/photo-1501973801540-537f08ccae7c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 111,
    slug: 'test-complet-laventure-solo-la-plus-dense',
    title: 'Test complet : l’aventure solo la plus dense',
    tag: 'Test',
    chapo:
      'Entre narration soignée et phase d’exploration fluide, ce titre impose une nouvelle référence pour les expériences solo.',
    image:
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 112,
    slug: 'test-rapide-lfps-qui-bouscule-les-codes',
    title: 'Test rapide : l’FPS qui bouscule les codes',
    tag: 'Test',
    chapo:
      'Une proposition audacieuse avec une direction artistique forte et un arsenal surprenant qui marque les esprits.',
    image:
      'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 121,
    slug: 'interview-avec-le-nouveau-directeur-de-creation',
    title: 'Interview : le nouveau directeur de création se confie',
    tag: 'Interview',
    chapo:
      'Dans cette entretien important, il revient sur sa vision rédactionnelle et les priorités qu’il souhaite mettre en place.',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 122,
    slug: 'interview-avec-une-figure-de-la-communaute-e-sport',
    title: 'Interview : une figure de la communauté e-sport',
    tag: 'Interview',
    chapo:
      'Un échange franc sur les nouveaux visages du gaming, la scène compétitive et les attentes des joueurs.',
    image:
      'https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=900&q=80',
  },
]

const normalizeTags = (tags) => {
  if (!tags) return []
  if (Array.isArray(tags)) return tags
  if (typeof tags === 'string') return [tags]
  return []
}

const matchesTag = (article, targetTag) => {
  const tagToMatch = targetTag.toLowerCase()
  const articleTags = [
    ...normalizeTags(article.tags),
    article.tag,
    article.status,
  ]
    .filter(Boolean)
    .map((tag) => tag.toString().toLowerCase())

  return articleTags.some((tag) => tag === tagToMatch || tag.includes(tagToMatch))
}

function ArticleCategoryPage({ defaultTag = 'actualité', title = 'Actualité' }) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    const loadArticles = async () => {
      setLoading(true)
      try {
        const data = await getArticles()
        if (active) setArticles(data)
      } catch (err) {
        if (active) setError(err.message || 'Impossible de charger les articles')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadArticles()

    return () => {
      active = false
    }
  }, [])

  const mergedArticles = [...articles, ...localArticles]
    .reduce((acc, article) => {
      if (!acc.some((item) => item.slug === article.slug)) {
        acc.push(article)
      }
      return acc
    }, [])

  const filteredArticles = mergedArticles.filter((article) => matchesTag(article, defaultTag))

  return (
    <div className="min-h-screen bg-[#0e111b] text-white">
      <Helmet>
        <title>PFE | {title}</title>
        <meta
          name="description"
          content={`Page ${title} : tous les articles avec le tag ${title}.`}
        />
      </Helmet>

      <Navbar />

      <main className="mx-auto max-w-7xl space-y-10 px-4 py-10">
        <section className="rounded-[2rem] bg-[#111827] p-8 shadow-2xl">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-mainBlue">Collection</p>
              <h1 className="text-4xl font-black">{title}</h1>
            </div>
            <p className="max-w-xl text-sm text-white/70">
              Retrouvez tous les articles publiés et classés sous le tag {title}.
            </p>
          </div>

          {loading && <div className="py-12 text-center text-white/70">Chargement des articles...</div>}
          {error && <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-center text-red-200">{error}</div>}

          {!loading && !error && (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                  <Link
                    key={article.id}
                    to={`/articles/${article.slug}`}
                    className="group overflow-hidden rounded-3xl border border-mainBlue/20 bg-[#0f172a] transition hover:-translate-y-1"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={article.featured_image || article.image}
                        alt={article.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-mainDark/80 via-transparent to-transparent" />
                    </div>
                    <div className="space-y-4 p-6">
                      <span className="inline-flex max-w-max whitespace-nowrap rounded-full bg-mainBlue/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-mainBlue">
                        {defaultTag}
                      </span>
                      <h2 className="text-xl font-semibold text-white">{article.title}</h2>
                      <p className="text-sm leading-6 text-white/70 line-clamp-3">
                        {article.chapo || 'Aucun chapo disponible.'}
                      </p>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="rounded-3xl border border-mainBlue/20 bg-[#0f172a] p-12 text-center text-white/70">
                  Aucun article trouvé pour le tag « {title} ».
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default ArticleCategoryPage
