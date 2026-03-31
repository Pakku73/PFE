import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { getArticles } from '../services/articleApi'

const featuredArticle = {
  id: 1,
  slug: 'le-patriarche-latin-de-jerusalem-empch-daccder-au-saint-spulcre-pour-la-messe-des-rameaux-rome-dnonce-une-offense-aux-croyants-',
  title:
    "Le patriarche latin de Jérusalem empêché d’accéder au Saint-Sépulcre pour la messe des Rameaux, Rome dénonce une « offense aux croyants »",
  tags: ['Religion', 'International'],
  chapo:
    "Le patriarche latin se voit refuser l’accès au Saint-Sépulcre pour la messe des Rameaux, une décision qui déclenche une vive réaction de Rome et une polémique médiatique.",
  image:
    'https://images.unsplash.com/photo-1549122728-f519709caa9c?auto=format&fit=crop&w=1200&q=80',
}

const latestArticles = [
  {
    id: 11,
    slug: 'mto-du-week-end-28-et-29-mars-un-changement-lheure-dt-sous-un-air-frais',
    title: 'Météo du week-end 28 et 29 mars : un changement à l’heure d’été sous un air frais',
    tag: 'Météo',
    chapo:
      'Un air frais accompagne l’arrivée du passage à l’heure d’été, avec des averses et un thermomètre qui peine à grimper en fin de semaine.',
    image:
      'https://images.unsplash.com/photo-1501973801540-537f08ccae7c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 12,
    slug: 'nouvelle-alliance-competitive-pour-2025',
    title: 'Nouvelle alliance compétitive pour 2025',
    tag: 'Actualité',
    chapo:
      'Les plus grandes équipes se préparent à un tournoi inédit avec des enjeux financiers et un format qui promet de bouleverser la scène esport.',
    image:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 13,
    slug: 'mise-a-jour-majeure-pour-la-saga-mythique',
    title: 'Mise à jour majeure pour la saga mythique',
    tag: 'Actualité',
    chapo:
      'Le studio annonce une version 2.0 qui repense le système de combat et ajoute une nouvelle région inspirée des légendes nordiques.',
    image:
      'https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 14,
    slug: 'lachat-in-game-qui-divise-les-joueurs',
    title: 'L’achat in-game qui divise les joueurs',
    tag: 'Actualité',
    chapo:
      'Une nouvelle expérience payante fait débat : faut-il accepter ces ajouts pour soutenir les développeurs ou préserver l’équité de la communauté ?',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 15,
    slug: 'evenement-surprise-dans-lunivers-cyberpunk',
    title: 'Événement surprise dans l’univers cyberpunk',
    tag: 'Actualité',
    chapo:
      'Un patch mystérieux relance l’univers dystopique avec des défis nocturnes et une intrigue additionnelle plus sombre que jamais.',
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 16,
    slug: 'nouvelles-images-du-jeu-independant-acclame',
    title: 'Nouvelles images du jeu indépendant acclamé',
    tag: 'Actualité',
    chapo:
      'Les premiers visuels révèlent une direction artistique audacieuse et un gameplay basé sur la coopération qui change les habitudes.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 17,
    slug: 'rumeur-remasterisation-dun-classique',
    title: 'Rumeur : remasterisation d’un classique',
    tag: 'Actualité',
    chapo:
      'Les indices s’accumulent autour d’une annonce prochaine d’un remaster qui pourrait retourner le cœur des fans des années 2000.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 18,
    slug: 'nouvelles-scenes-de-bataille-en-ligne-pour-lhiver',
    title: 'Nouvelles scènes de bataille en ligne pour l’hiver',
    tag: 'Games',
    chapo:
      'Une mise à jour hivernale ajoute des champs enneigés, des modes coopératifs et une météo destructrice.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 19,
    slug: 'lavenir-des-sports-electroniques-sous-haute-tension',
    title: "L’avenir des sports électroniques sous haute tension",
    tag: 'eSport',
    chapo:
      'Entre nouveaux contrats et rivalités de licences, la scène esport se prépare à des transformations majeures.',
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
  },
]

const recentTests = [
  {
    id: 21,
    slug: 'test-complet-laventure-solo-la-plus-dense',
    title: 'Test complet : l’aventure solo la plus dense',
    tag: 'Test',
    chapo:
      'Entre narration soignée et phase d’exploration fluide, ce titre impose une nouvelle référence pour les expériences solo.',
    image:
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 22,
    slug: 'test-rapide-lfps-qui-bouscule-les-codes',
    title: 'Test rapide : l’FPS qui bouscule les codes',
    tag: 'Test',
    chapo:
      'Une proposition audacieuse avec une direction artistique forte et un arsenal surprenant qui marque les esprits.',
    image:
      'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 23,
    slug: 'test-la-simulation-sportive-la-plus-immersive',
    title: 'Test : la simulation sportive la plus immersive',
    tag: 'Test',
    chapo:
      'Le réalisme atteint des sommets, du gameplay aux menus de gestion, pour un public exigeant à la recherche d’authenticité.',
    image:
      'https://images.unsplash.com/photo-1516117172878-fd2c41f4a759?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 24,
    slug: 'test-lenigme-narrative-qui-captive',
    title: 'Test : l’énigme narrative qui captive',
    tag: 'Test',
    chapo:
      'Une écriture fine et un univers mystérieux portent ce jeu vers un final que l’on ne voit pas venir.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 25,
    slug: 'test-course-arcade-aux-graphismes-dynamiques',
    title: 'Test : course arcade aux graphismes dynamiques',
    tag: 'Test',
    chapo:
      'Des sensations rapides, un level design incisif et un mode multijoueur parfaitement huilé.',
    image:
      'https://images.unsplash.com/photo-1528731708534-816fe59f90ad?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 26,
    slug: 'test-aventure-narrative-avec-des-choix-lourds',
    title: 'Test : aventure narrative avec des choix lourds',
    tag: 'Test',
    chapo:
      'Un jeu qui pousse à réfléchir, à décider et à vivre chaque conséquence avec intensité.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
  },
]

const truncateChapo = (text, maxLength) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  const snippet = text.slice(0, maxLength).trim()
  const lastSpace = snippet.lastIndexOf(' ')
  return lastSpace > 0 ? snippet.slice(0, lastSpace) : snippet
}

const normalizeTags = (tags) => {
  if (!tags) return []
  if (Array.isArray(tags)) return tags
  if (typeof tags === 'string') return [tags]
  return []
}

function Home() {
  const [publishedArticles, setPublishedArticles] = useState([])
  const [loadingArticles, setLoadingArticles] = useState(false)

  useEffect(() => {
    let active = true
    const loadArticles = async () => {
      setLoadingArticles(true)
      try {
        const data = await getArticles()
        if (active) setPublishedArticles(data)
      } catch (error) {
        console.error('Unable to load homepage articles:', error)
      } finally {
        if (active) setLoadingArticles(false)
      }
    }

    loadArticles()
    return () => {
      active = false
    }
  }, [])

  const combinedLatestArticles = useMemo(() => {
    const merged = [...publishedArticles, ...latestArticles]
    const seen = new Map()
    merged.forEach((article) => {
      if (!seen.has(article.slug)) {
        seen.set(article.slug, article)
      }
    })
    return Array.from(seen.values())
  }, [publishedArticles])

  const effectiveFeaturedArticle = publishedArticles[0] || featuredArticle
  const heroChapo = useMemo(
    () => truncateChapo(effectiveFeaturedArticle.chapo, 150),
    [effectiveFeaturedArticle]
  )
  const heroTags = normalizeTags(effectiveFeaturedArticle.tags || featuredArticle.tags)
  const latestRow = useMemo(() => {
    return combinedLatestArticles.filter((article) => article.slug !== effectiveFeaturedArticle.slug).slice(0, 8)
  }, [combinedLatestArticles, effectiveFeaturedArticle])
  const testsRow = useMemo(() => recentTests.slice(0, 6), [])

  return (
    <div className="min-h-screen bg-[#0e111b] text-white">
      <Helmet>
        <title>PFE | Journal jeux vidéo</title>
        <meta
          name="description"
          content="PFE est un journal en ligne dédié aux jeux vidéo : actualités, tests, interviews et analyses pour les joueurs exigeants."
        />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <Navbar />

      <main className="mx-auto max-w-7xl space-y-16 px-4 py-8">
        <section className="rounded-[2rem] overflow-hidden bg-[#111827] shadow-2xl">
          <Link to={`/articles/${effectiveFeaturedArticle.slug}`} className="block">
            <div className="relative h-[520px] overflow-hidden rounded-[2rem]">
              <img
                src={effectiveFeaturedArticle.featured_image || effectiveFeaturedArticle.image}
                alt={effectiveFeaturedArticle.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mainDark/95 via-mainDark/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12">
                <div className="mb-4 flex flex-wrap gap-3">
                  {heroTags.length > 0 ? (
                    heroTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex whitespace-nowrap rounded-full border border-mainBlue/70 bg-mainBlue/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-mainBlue"
                      >
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="inline-flex max-w-max rounded-full border border-mainBlue/70 bg-mainBlue/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-mainBlue">
                      Actualité
                    </span>
                  )}
                </div>
                <h1 className="max-w-3xl text-4xl font-bold leading-tight lg:text-6xl text-white break-words">
                  {effectiveFeaturedArticle.title}
                </h1>
                <p className="mt-6 max-w-2xl text-sm leading-6 text-white/80 lg:text-base">
                  {heroChapo}
                  <span className="font-semibold text-mainBlue"> voir plus</span>
                </p>
              </div>
            </div>
          </Link>
        </section>

        <section>
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-mainBlue">Section</p>
              <h2 className="text-3xl font-bold">Dernières actualités</h2>
            </div>
            <p className="max-w-xl text-sm text-white/70">
              Retrouvez les articles les plus récents, choisis pour leur impact sur la communauté et l’actualité du monde gaming.
            </p>
          </div>

          <div className="overflow-x-auto pb-4">
            <div className="grid auto-cols-[minmax(320px,1fr)] grid-flow-col gap-4 lg:grid-rows-2 lg:grid-flow-col">
              {latestRow.map((article) => (
                <Link
                  key={article.id}
                  to={`/articles/${article.slug}`}
                  className="group min-w-[320px] overflow-hidden rounded-2xl bg-[#111827] shadow-xl transition hover:-translate-y-1"
                >
                  <div className="relative h-[520px] overflow-hidden">
                    <img
                      src={article.featured_image || article.image}
                      alt={article.title}
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-200/40 via-transparent to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/30" />
                    <div className="relative flex h-full flex-col justify-end p-6">
                      <span className="mb-4 inline-flex max-w-max whitespace-nowrap rounded-full bg-mainBlue/20 px-3 py-1 text-xs uppercase tracking-[0.16em] text-mainBlue">
                        {normalizeTags(article.tags)[0] || article.tag || article.status || 'Actualité'}
                      </span>
                      <div className="space-y-4">
                        <h3 className="text-2xl font-semibold text-white break-words">
                          {article.title}
                        </h3>
                        <p className="text-sm leading-6 text-white/80 line-clamp-4">
                          {truncateChapo(article.chapo || '', 120)}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-mainBlue">Section</p>
              <h2 className="text-3xl font-bold">Tests récents</h2>
            </div>
            <p className="max-w-xl text-sm text-white/70">
              Les tests récents sélectionnés pour vous aider à trouver le titre parfait pour votre prochaine session de jeu.
            </p>
          </div>

          <div className="overflow-x-auto pb-4">
            <div className="grid auto-cols-[minmax(360px,1fr)] grid-flow-col gap-4 lg:grid-rows-3 lg:grid-flow-col">
              {testsRow.map((article) => (
                <Link
                  key={article.id}
                  to={`/articles/${article.slug}`}
                  className="group min-w-[360px] overflow-hidden rounded-3xl bg-[#111827] shadow-xl transition hover:-translate-y-1"
                >
                  <div className="flex h-48 flex-col overflow-hidden rounded-t-3xl bg-[#0f172a]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="mb-3 inline-flex max-w-max whitespace-nowrap rounded-full bg-mainBlue/20 px-3 py-1 text-xs uppercase tracking-[0.16em] text-mainBlue">
                      {article.tag || 'Test'}
                    </div>
                    <h3 className="text-xl font-semibold text-white break-words">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-white/70">
                      {truncateChapo(article.chapo, 100)}
                      <span className="font-semibold text-mainBlue"> voir plus</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Home;