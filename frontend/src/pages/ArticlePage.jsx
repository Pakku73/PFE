import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { getArticleBySlug } from '../services/articleApi';

const STATIC_ARTICLES = {
  'le-patriarche-latin-de-jerusalem-empch-daccder-au-saint-spulcre-pour-la-messe-des-rameaux-rome-dnonce-une-offense-aux-croyants-': {
    id: 1001,
    title:
      "Le patriarche latin de Jérusalem empêché d’accéder au Saint-Sépulcre pour la messe des Rameaux, Rome dénonce une « offense aux croyants »",
    chapo:
      "Le patriarche latin se voit refuser l’accès à l’un des lieux les plus sacrés de Jérusalem pour la messe des Rameaux, une décision qui provoque une réaction immédiate de Rome.",
    image:
      'https://images.unsplash.com/photo-1549122728-f519709caa9c?auto=format&fit=crop&w=1200&q=80',
    content: {
      info: {
        tags: ['Religion', 'International'],
        authors: 'Agence Rome',
      },
      blocks: [
        {
          type: 'paragraph',
          text: 'L’évêque a été stoppé à l’entrée du Saint-Sépulcre, entraînant une condamnation officielle de la part des autorités vaticanes. La situation ravive les tensions autour de l’accès aux lieux saints à Jérusalem.',
        },
        {
          type: 'subtitle',
          text: 'Une offense perçue par les croyants',
        },
        {
          type: 'paragraph',
          text: 'Rome parle d’une ‘‘offense aux croyants’’ et appelle à des explications claires. Plusieurs responsables religieux demandent une enquête afin de garantir le respect des traditions liturgiques.',
        },
      ],
    },
    created_at: new Date().toISOString(),
    published_at: new Date().toISOString(),
  },
  'mto-du-week-end-28-et-29-mars-un-changement-lheure-dt-sous-un-air-frais': {
    image:
      'https://images.unsplash.com/photo-1501973801540-537f08ccae7c?auto=format&fit=crop&w=1200&q=80',
    id: 1002,
    title: 'Météo du week-end 28 et 29 mars : un changement à l’heure d’été sous un air frais',
    chapo:
      'Le passage à l’heure d’été se fait sous un air frais et quelques averses, avec des températures qui restent modérées pour la fin mars.',
    content: {
      info: {
        tags: ['Météo', 'Société'],
        authors: 'Météo France',
      },
      blocks: [
        {
          type: 'paragraph',
          text: 'Ce week-end marque le changement officiel d’heure et apporte un temps frais sur une grande partie du pays. Les matinées seront dominées par des nuages et des températures autour de 10°C.',
        },
        {
          type: 'subtitle',
          text: 'Prévisions pour le dimanche',
        },
        {
          type: 'paragraph',
          text: 'L’après-midi sera plus ensoleillé, mais le vent restera sensible. Les autorités recommandent de bien préparer le passage à l’heure d’été et de vérifier ses horloges avant de se coucher.',
        },
      ],
    },
    created_at: new Date().toISOString(),
    published_at: new Date().toISOString(),
  },
};

function ArticlePage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    getArticleBySlug(slug)
      .then((data) => {
        const fallback = STATIC_ARTICLES[slug];
        if (fallback) {
          const merged = { ...fallback, ...data };
          if (!merged.image) merged.image = fallback.image;
          if (!merged.chapo) merged.chapo = fallback.chapo;
          if (!merged.title) merged.title = fallback.title;
          setArticle(merged);
        } else {
          setArticle(data);
        }
      })
      .catch(() => {
        const fallback = STATIC_ARTICLES[slug];
        if (fallback) {
          setArticle(fallback);
        } else {
          setError('Article introuvable');
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="p-6">Chargement...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;
  if (!article) return <div className="p-6">Article introuvable</div>;

  let content = article.content;
  if (typeof content === 'string') {
    try {
      content = JSON.parse(content);
    } catch {
      content = { blocks: [] };
    }
  }

  const blocks = content?.blocks || [];
  const hasInlineImage = blocks.some((block) => block.type === 'image');
  const featuredImage = article.featured_image || article.image;
  const meta = content?.info || {};
  const tags = Array.isArray(meta.tags) ? meta.tags : [];
  const authors = meta.authors || 'Auteur inconnu';
  const publishedAt = new Date(article.published_at || article.created_at).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-mainDark text-white">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-14">
        <article className="space-y-10">
          {featuredImage && !hasInlineImage && (
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#0f172a]">
              <img src={featuredImage} alt={article.title} className="h-80 w-full object-cover" />
            </div>
          )}
          <header className="space-y-6 text-center">
            <p className="text-sm uppercase tracking-[0.28em] text-mainBlue">Article</p>
            <h1 className="font-Oswald text-5xl font-black tracking-tight text-mainBlue sm:text-6xl">
              {article.title}
            </h1>
            <p className="mx-auto max-w-3xl text-xl leading-8 text-mainBlue font-DM_Serif">
              {article.chapo}
            </p>
            <div className="mx-auto h-1 w-24 rounded-full bg-mainBlue/30" />
            <div className="flex flex-col items-center justify-center gap-3 text-sm text-white/70 sm:flex-row">
              <span>
                Par <span className="font-semibold text-white">{authors}</span>
              </span>
              <span className="hidden sm:inline">•</span>
              <span>{publishedAt}</span>
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-mainBlue/50 bg-mainBlue/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-mainBlue"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          <section className="space-y-12">
            {blocks.map((block, index) => {
              if (block.type === 'subtitle') {
                return (
                  <h2 key={index} className="font-Oswald text-3xl font-bold text-mainBlue">
                    {block.text}
                  </h2>
                );
              }

              if (block.type === 'paragraph') {
                return (
                  <p key={index} className="font-Roboto text-base leading-8 text-white/80">
                    {block.text}
                  </p>
                );
              }

              if (block.type === 'image') {
                return (
                  <div key={index} className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
                    <img src={block.src} alt={article.title} className="w-full object-cover" />
                  </div>
                );
              }

              if (block.type === 'recommendation') {
                return (
                  <div key={index} className="rounded-3xl border border-mainBlue/30 bg-[#111827] p-6">
                    <div className="mb-4 h-1 w-16 rounded-full bg-mainBlue/20" />
                    <p className="font-Oswald text-mainBlue">Pour vous :</p>
                    <div className="mt-4 space-y-3">
                      {Array.isArray(block.items) && block.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="rounded-2xl bg-[#0f172a] p-4 shadow-sm">
                          <p className="font-semibold text-white">{item.title}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              return null;
            })}
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}

export default ArticlePage;
