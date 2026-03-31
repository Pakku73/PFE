const API_BASE = "http://localhost:4000/api/articles";
const AUTH_BASE = "http://localhost:4000/api/auth";

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
};

const refreshAccessToken = async () => {
  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) throw new Error('Aucun refresh token disponible');

  const res = await fetch(`${AUTH_BASE}/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(json?.error || 'Impossible de rafraîchir le token');
  }
  localStorage.setItem('token', json.accessToken);
  return json.accessToken;
};

const authenticatedFetch = async (url, options = {}) => {
  const initialOptions = {
    ...options,
    headers: {
      ...(options.headers || {}),
      ...getAuthHeaders(),
    },
  };

  let res = await fetch(url, initialOptions);

  if (res.status === 401) {
    try {
      await refreshAccessToken();
      const retryOptions = {
        ...options,
        headers: {
          ...(options.headers || {}),
          ...getAuthHeaders(),
        },
      };
      res = await fetch(url, retryOptions);
    } catch (err) {
      throw err;
    }
  }

  return res;
};

export async function createArticle(data) {
  const res = await authenticatedFetch(API_BASE, {
    method: 'POST',
    body: JSON.stringify(data),
  });

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(json?.error || json?.message || 'Erreur création article');
  }

  return json;
}

export async function updateArticle(id, data) {
  const res = await authenticatedFetch(`${API_BASE}/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(json?.error || json?.message || 'Erreur mise à jour article');
  }

  return json;
}

export async function getArticles() {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error('Impossible de récupérer les articles');
  return res.json();
}

export async function getMyArticles() {
  const res = await authenticatedFetch(`${API_BASE}/my`, {
    method: 'GET',
  });
  if (!res.ok) throw new Error('Impossible de récupérer vos articles');
  return res.json();
}

export async function getArticleBySlug(slug) {
  const res = await fetch(`${API_BASE}/${slug}`);
  if (!res.ok) throw new Error('Article introuvable');
  return res.json();
}

export async function getArticleById(id) {
  const res = await authenticatedFetch(`${API_BASE}/id/${id}`, {
    method: 'GET',
  });
  if (!res.ok) throw new Error('Article introuvable');
  return res.json();
}

export async function validateArticle(id) {
  const res = await authenticatedFetch(`${API_BASE}/${id}/validate`, {
    method: 'PATCH',
  });
  if (!res.ok) throw new Error('Impossible de valider l’article');
  return res.json();
}

export async function requestFixArticle(id) {
  const res = await authenticatedFetch(`${API_BASE}/${id}/to_fix`, {
    method: 'PATCH',
  });
  if (!res.ok) throw new Error('Impossible de mettre l’article en correction');
  return res.json();
}

export async function submitArticle(id) {
  const res = await authenticatedFetch(`${API_BASE}/${id}/submit`, {
    method: 'PATCH',
  });
  if (!res.ok) throw new Error('Impossible de soumettre l’article');
  return res.json();
}

export async function publishArticle(id) {
  const res = await authenticatedFetch(`${API_BASE}/${id}/publish`, {
    method: 'PATCH',
  });
  if (!res.ok) throw new Error('Impossible de publier l’article');
  return res.json();
}

export async function deleteArticle(id) {
  const res = await authenticatedFetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const json = await res.json().catch(() => null);
    throw new Error(json?.error || 'Impossible de supprimer l’article');
  }
  return res.json().catch(() => null);
}
