function ArticleEditor({ blocks, setBlocks }) {

  const addBlock = (type) => {

    const newBlock = {
      type: type,
      content: ""
    }

    setBlocks([...blocks, newBlock])
  }

  const updateBlock = (index, value) => {

    const newBlocks = [...blocks]
    newBlocks[index].content = value

    setBlocks(newBlocks)
  }

  return (

    <div className="space-y-6">

      <h2 className="text-xl font-bold">
        Contenu de l'article
      </h2>

      <div className="flex gap-2">

        <button
          onClick={()=>addBlock("text")}
          className="bg-gray-200 px-3 py-1 rounded"
        >
          Texte
        </button>

        <button
          onClick={()=>addBlock("subtitle")}
          className="bg-gray-200 px-3 py-1 rounded"
        >
          Sous titre
        </button>

        <button
          onClick={()=>addBlock("image")}
          className="bg-gray-200 px-3 py-1 rounded"
        >
          Image
        </button>

      </div>

      {blocks.map((block, index) => {

        if(block.type === "text"){

          return (
            <textarea
              key={index}
              className="border p-2 w-full"
              placeholder="Texte..."
              onChange={(e)=>updateBlock(index, e.target.value)}
            />
          )
        }

        if(block.type === "subtitle"){

          return (
            <input
              key={index}
              className="border p-2 w-full font-bold"
              placeholder="Sous titre"
              onChange={(e)=>updateBlock(index, e.target.value)}
            />
          )
        }

        if(block.type === "image"){

          return (
            <input
              key={index}
              className="border p-2 w-full"
              placeholder="URL de l'image"
              onChange={(e)=>updateBlock(index, e.target.value)}
            />
          )
        }

      })}

    </div>
  )
}

export default ArticleEditor