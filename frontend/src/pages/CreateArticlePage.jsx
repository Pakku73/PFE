import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  createArticle,
  getArticleById,
  updateArticle,
  submitArticle,
  publishArticle,
} from '../services/articleApi';

const emptyBlock = (type) => {
  const id = Date.now() + Math.random();
  switch (type) {
    case 'title':
      return { id, type: 'title', text: '' };
    case 'chapo':
      return { id, type: 'chapo', text: '' };
    case 'subtitle':
      return { id, type: 'subtitle', text: '' };
    case 'paragraph':
      return { id, type: 'paragraph', text: '' };
    case 'image':
      return { id, type: 'image', src: '' };
    case 'recommendation':
      return {
        id,
        type: 'recommendation',
        items: [{ id: Date.now() + 1, title: '', slug: '' }],
      };
    case 'info':
      return { id, type: 'info', authors: '', tags: '', readTime: '' };
    default:
      return { id, type: 'paragraph', text: '' };
  }
};

function CreateArticlePage() {
  const [blocks, setBlocks] = useState([]);
  const [status, setStatus] = useState('draft');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [dragIndex, setDragIndex] = useState(null);

  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getArticleById(id)
      .then((article) => {
        let parsedContent = article.content;
        if (typeof article.content === 'string') {
          try {
            parsedContent = JSON.parse(article.content);
          } catch {
            parsedContent = { blocks: [] };
          }
        }
        setBlocks(parsedContent?.blocks || []);
        setStatus(article.status || 'draft');
      })
      .catch((err) => {
        setMessage(err.message);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const addBlock = (type) => {
    setBlocks((current) => [...current, emptyBlock(type)]);
  };

  const updateBlock = (index, updated) => {
    setBlocks((current) => {
      const next = [...current];
      next[index] = { ...next[index], ...updated };
      return next;
    });
  };

  const removeBlock = (index) => {
    setBlocks((current) => current.filter((_, i) => i !== index));
  };

  const moveBlock = (fromIndex, toIndex) => {
    setBlocks((current) => {
      const next = [...current];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  };

  const handleDragStart = (index) => {
    setDragIndex(index);
  };

  const handleDrop = (index) => {
    if (dragIndex === null || dragIndex === index) return;
    moveBlock(dragIndex, index);
    setDragIndex(null);
  };

  const getTitle = () => {
    const titleBlock = blocks.find((block) => block.type === 'title');
    return titleBlock?.text || '';
  };

  const getChapo = () => {
    const chapoBlock = blocks.find((block) => block.type === 'chapo');
    return chapoBlock?.text || '';
  };

  const getFeaturedImage = () => {
    const imageBlock = blocks.find((block) => block.type === 'image' && block.src);
    return imageBlock?.src || null;
  };

  const getInfo = () => {
    const infoBlock = blocks.find((block) => block.type === 'info');
    return {
      authors: infoBlock?.authors || '',
      tags: Array.isArray(infoBlock?.tags)
        ? infoBlock.tags
        : infoBlock?.tags?.split(',').map((tag) => tag.trim()).filter(Boolean) || [],
      readTime: infoBlock?.readTime || '',
    };
  };

  const validateDraft = () => {
    const title = getTitle();
    if (!title || title.trim().length < 5) {
      setMessage('Le titre de l’article est requis et doit contenir au moins 5 caractères.');
      return false;
    }
    if (blocks.length === 0) {
      setMessage('Ajoute au moins un bloc de contenu.');
      return false;
    }
    return true;
  };

  const submit = async (nextStatus) => {
    setMessage('');
    if (!validateDraft()) return;
    setLoading(true);

    const payload = {
      title: getTitle(),
      chapo: getChapo(),
      featured_image: getFeaturedImage(),
      status: nextStatus,
      content: {
        blocks,
        info: getInfo(),
      },
    };

    try {
      if (id) {
        await updateArticle(id, payload);
        if (nextStatus === 'in_review') {
          await submitArticle(id);
        }
      } else {
        const created = await createArticle(payload);
        if (nextStatus === 'in_review') {
          await submitArticle(created.id);
        }
      }
      setMessage('Article enregistré.');
      if (!id) navigate('/articles');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePublish = async () => {
    if (!id) return;
    setLoading(true);
    try {
      await publishArticle(id);
      setMessage('Article publié !');
      navigate('/articles');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addRecommendationItem = (blockIndex) => {
    updateBlock(blockIndex, {
      items: [...blocks[blockIndex].items, { id: Date.now(), title: '', slug: '' }],
    });
  };

  const updateRecommendationItem = (blockIndex, itemIndex, field, value) => {
    const block = blocks[blockIndex];
    const items = block.items.map((item, index) =>
      index === itemIndex ? { ...item, [field]: value } : item
    );
    updateBlock(blockIndex, { items });
  };

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <header className="mb-10 border-b border-gray-200 pb-6">
          <p className="text-sm uppercase tracking-[0.24em] text-mainBlue">CMS de rédaction</p>
          <h1 className="mt-4 text-4xl font-black">Créer un article</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Ajoute les éléments un par un pour composer la forme finale de l’article.
          </p>
        </header>

        <section className="mb-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => addBlock('title')}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-black shadow-sm transition hover:bg-slate-50"
          >
            Titre
          </button>
          <button
            type="button"
            onClick={() => addBlock('chapo')}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-black shadow-sm transition hover:bg-slate-50"
          >
            Chapo
          </button>
          <button
            type="button"
            onClick={() => addBlock('subtitle')}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-black shadow-sm transition hover:bg-slate-50"
          >
            Sous-titre
          </button>
          <button
            type="button"
            onClick={() => addBlock('paragraph')}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-black shadow-sm transition hover:bg-slate-50"
          >
            Content
          </button>
          <button
            type="button"
            onClick={() => addBlock('image')}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-black shadow-sm transition hover:bg-slate-50"
          >
            Media
          </button>
          <button
            type="button"
            onClick={() => addBlock('recommendation')}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-black shadow-sm transition hover:bg-slate-50"
          >
            Recommendation
          </button>
          <button
            type="button"
            onClick={() => addBlock('info')}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-black shadow-sm transition hover:bg-slate-50"
          >
            Info article
          </button>
        </section>

        <section className="space-y-6">
          {blocks.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-600">
              Aucun bloc pour le moment. Clique sur un bouton pour ajouter un bloc dans la colonne.
            </div>
          )}

          {blocks.map((block, index) => (
            <div
              key={block.id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => handleDrop(index)}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-mainBlue/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-mainBlue">
                    {block.type === 'title' && 'Titre'}
                    {block.type === 'chapo' && 'Chapo'}
                    {block.type === 'subtitle' && 'Sous-titre'}
                    {block.type === 'paragraph' && 'Contenu'}
                    {block.type === 'image' && 'Media'}
                    {block.type === 'recommendation' && 'Recommendation'}
                    {block.type === 'info' && 'Info article'}
                  </span>
                  <span className="text-xs text-slate-500">Glisser pour réorganiser</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeBlock(index)}
                  className="text-sm font-semibold text-red-600 transition hover:text-red-700"
                >
                  Supprimer
                </button>
              </div>

              {block.type === 'title' && (
                <input
                  value={block.text}
                  onChange={(e) => updateBlock(index, { text: e.target.value })}
                  placeholder="Titre de l'article"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-black outline-none focus:border-mainBlue"
                />
              )}

              {block.type === 'chapo' && (
                <textarea
                  value={block.text}
                  onChange={(e) => updateBlock(index, { text: e.target.value })}
                  placeholder="Chapo de l'article"
                  className="w-full min-h-[120px] rounded-3xl border border-slate-300 bg-white px-4 py-3 text-black outline-none focus:border-mainBlue"
                />
              )}

              {block.type === 'subtitle' && (
                <input
                  value={block.text}
                  onChange={(e) => updateBlock(index, { text: e.target.value })}
                  placeholder="Sous-titre"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-black outline-none focus:border-mainBlue"
                />
              )}

              {block.type === 'paragraph' && (
                <textarea
                  value={block.text}
                  onChange={(e) => updateBlock(index, { text: e.target.value })}
                  placeholder="Paragraphe"
                  className="w-full min-h-[140px] rounded-3xl border border-slate-300 bg-white px-4 py-3 text-black outline-none focus:border-mainBlue"
                />
              )}

              {block.type === 'image' && (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => updateBlock(index, { src: '' })}
                    className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-slate-50"
                  >
                    Ajouter une image
                  </button>
                  <input
                    value={block.src}
                    onChange={(e) => updateBlock(index, { src: e.target.value })}
                    placeholder="URL de l'image"
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-black outline-none focus:border-mainBlue"
                  />
                  {block.src && (
                    <div className="overflow-hidden rounded-3xl border border-slate-200">
                      <img src={block.src} alt="Media" className="w-full object-cover" />
                    </div>
                  )}
                </div>
              )}

              {block.type === 'info' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-slate-700">Auteur(s)</label>
                    <input
                      value={block.authors}
                      onChange={(e) => updateBlock(index, { authors: e.target.value })}
                      placeholder="Auteur(s)"
                      className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-black outline-none focus:border-mainBlue"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700">Tags</label>
                    <input
                      value={block.tags}
                      onChange={(e) => updateBlock(index, { tags: e.target.value })}
                      placeholder="tag1, tag2"
                      className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-black outline-none focus:border-mainBlue"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700">Temps de lecture</label>
                    <input
                      value={block.readTime}
                      onChange={(e) => updateBlock(index, { readTime: e.target.value })}
                      placeholder="Ex : 5 min"
                      className="mt-2 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-black outline-none focus:border-mainBlue"
                    />
                  </div>
                </div>
              )}

              {block.type === 'recommendation' && (
                <div className="space-y-4">
                  {block.items.map((item, itemIndex) => (
                    <div key={item.id} className="space-y-3 rounded-2xl border border-slate-300 bg-white p-4">
                      <input
                        value={item.title}
                        onChange={(e) => updateRecommendationItem(index, itemIndex, 'title', e.target.value)}
                        className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-black outline-none focus:border-mainBlue"
                        placeholder="Titre article recommandé"
                      />
                      <input
                        value={item.slug}
                        onChange={(e) => updateRecommendationItem(index, itemIndex, 'slug', e.target.value)}
                        className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-black outline-none focus:border-mainBlue"
                        placeholder="Lien ou slug"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => addRecommendationItem(index)}
                    className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-slate-50"
                  >
                    Ajouter une recommandation
                  </button>
                </div>
              )}
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => submit('draft')}
              className="w-full rounded-full bg-mainBlue px-4 py-3 text-sm font-semibold text-white transition hover:bg-DarkBlue"
            >
              Enregistrer en brouillon
            </button>
            <button
              type="button"
              onClick={() => submit('in_review')}
              className="w-full rounded-full border border-mainBlue bg-white px-4 py-3 text-sm font-semibold text-mainBlue transition hover:bg-slate-50"
            >
              Soumettre à validation
            </button>
            {isEdit && status === 'validated' && (
              <button
                type="button"
                onClick={handlePublish}
                className="w-full rounded-full border border-mainBlue bg-white px-4 py-3 text-sm font-semibold text-mainBlue transition hover:bg-slate-50"
              >
                Publier l’article
              </button>
            )}
          </div>
          {message && <p className="mt-4 text-sm text-mainBlue">{message}</p>}
        </section>
      </div>
    </div>
  );
}

export default CreateArticlePage;
