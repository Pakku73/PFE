function ArticleForm({ setArticle }) {

  const updateField = (field, value) => {
    setArticle(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (

    <div className="space-y-4">

      <input
        placeholder="Titre"
        className="border p-2 w-full"
        onChange={(e)=>updateField("title", e.target.value)}
      />

      <textarea
        placeholder="Introduction"
        className="border p-2 w-full"
        onChange={(e)=>updateField("introduction", e.target.value)}
      />

      <input
        placeholder="Auteur"
        className="border p-2 w-full"
        onChange={(e)=>updateField("author", e.target.value)}
      />

      <input
        placeholder="Temps de lecture"
        className="border p-2 w-full"
        onChange={(e)=>updateField("readTime", e.target.value)}
      />

      <input
        placeholder="Tags (séparés par virgule)"
        className="border p-2 w-full"
        onChange={(e)=>updateField("tags", e.target.value.split(","))}
      />

    </div>
  )
}

export default ArticleForm