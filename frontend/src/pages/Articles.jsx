import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { getMyArticles, validateArticle, requestFixArticle, deleteArticle } from '../services/articleApi';

const statusLabels = {
  draft: 'Brouillon',
  in_review: 'En relecture',
  to_fix: 'À corriger',
  validated: 'Validé',
  published: 'Publié',
};

function Articles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userRoles, setUserRoles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUserRoles(decoded.roles || []);
      } catch {
        setUserRoles([]);
      }
    }

    async function load() {
      try {
        const data = await getMyArticles();
        setArticles(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const grouped = {
    draft: [],
    in_review: [],
    to_fix: [],
    validated: [],
    published: [],
  };

  articles.forEach((article) => {
    grouped[article.status]?.push(article);
  });

  const canManageReview = userRoles.some((role) => ['chiefeditor', 'ChiefEditor', 'admin', 'Admin'].includes(role));
  const isAdmin = userRoles.some((role) => ['admin', 'Admin'].includes(role));

  const renderRow = (status) => {
    const row = grouped[status];
    if (!row.length) return null;
    return (
      <section key={status} className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-mainBlue">Statut</p>
            <h2 className="text-2xl text-black font-bold">{statusLabels[status]}</h2>
          </div>
          {status === 'draft' && (
            <button
              onClick={() => navigate('/editor/create')}
              className="rounded-full border border-mainBlue bg-transparent px-5 py-2 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue/10"
            >
              Nouveau article
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {row.map((article) => (
            <article key={article.id} className="rounded-3xl border border-mainBlue/20 bg-[#111827] p-5 shadow-lg">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{article.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/70 line-clamp-3">{article.chapo || 'Aucun chapo défini.'}</p>
                </div>
                <span className="rounded-full bg-mainBlue/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-mainBlue">
                  {statusLabels[article.status]}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    if (['draft', 'to_fix', 'in_review', 'validated'].includes(article.status)) {
                      navigate(`/editor/edit/${article.id}`);
                    } else {
                      navigate(`/articles/${article.slug}`);
                    }
                  }}
                  className="rounded-full bg-mainBlue px-4 py-2 text-sm font-semibold text-mainDark transition hover:bg-DarkBlue"
                >
                  {['draft', 'to_fix', 'in_review', 'validated'].includes(article.status)
                    ? 'Éditer'
                    : 'Voir l’article'}
                </button>
                {isAdmin && (
                  <button
                    onClick={async () => {
                      if (!window.confirm('Supprimer cet article ?')) return;
                      try {
                        await deleteArticle(article.id);
                        const updated = await getMyArticles();
                        setArticles(updated);
                      } catch (err) {
                        setError(err.message);
                      }
                    }}
                    className="rounded-full border border-red-500 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    Supprimer
                  </button>
                )}
                {article.status === 'in_review' && canManageReview && (
                  <>
                    <button
                      onClick={async () => {
                        try {
                          await requestFixArticle(article.id);
                          const updated = await getMyArticles();
                          setArticles(updated);
                        } catch (err) {
                          setError(err.message);
                        }
                      }}
                      className="rounded-full border border-red-500 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                    >
                      À corriger
                    </button>
                    <button
                      onClick={async () => {
                        try {
                          await validateArticle(article.id);
                          const updated = await getMyArticles();
                          setArticles(updated);
                        } catch (err) {
                          setError(err.message);
                        }
                      }}
                      className="rounded-full border border-mainBlue bg-white px-4 py-2 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue/10"
                    >
                      Valider
                    </button>
                  </>
                )}
                {article.status === 'validated' && (
                  <button
                    onClick={() => navigate(`/editor/edit/${article.id}`)}
                    className="rounded-full border border-mainBlue px-4 py-2 text-sm font-semibold text-mainBlue transition hover:bg-mainBlue/10"
                  >
                    Publier
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  };

  if (loading) {
    return <div className="p-6">Chargement...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-400">{error}</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-mainBlue">Espace rédacteur</p>
          <h1 className="text-4xl font-black">Vos articles</h1>
        </div>
        <button
          onClick={() => navigate('/editor/create')}
          className="rounded-full bg-mainBlue px-6 py-3 text-sm font-semibold text-mainDark transition hover:bg-DarkBlue"
        >
          Créer un nouvel article
        </button>
      </div>

      <div className="space-y-12">
        {renderRow('draft')}
        {renderRow('to_fix')}
        {renderRow('in_review')}
        {renderRow('validated')}
        {renderRow('published')}
      </div>
    </div>
  );
}

export default Articles;