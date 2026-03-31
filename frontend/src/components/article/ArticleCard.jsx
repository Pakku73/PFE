function ArticleCard({ article }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">

      <img
        src={article.image}
        className="w-full h-40 object-cover"
      />

      <div className="p-4">

        <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded">
          {article.tag}
        </span>

        <h3 className="font-bold mt-2">
          {article.title}
        </h3>

        <p className="text-sm text-gray-600 line-clamp-3">
          {article.excerpt}
        </p>

      </div>

    </div>
  )
}
export default ArticleCard;