function HeroArticle({ article }) {
  return (
    <div className="relative h-64 rounded-xl overflow-hidden">

      <img
        src={article.image}
        className="w-full h-full object-cover"
        alt={article?.title || "Article"}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">

        <h2 className="text-white text-xl font-bold">
          {article.title}
        </h2>

      </div>

    </div>
  )
}
export default HeroArticle;