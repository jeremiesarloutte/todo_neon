

export default function FormList({createPost}: {createPost: (formData: FormData) => Promise<void>}) {
    
  return (
    <form action={createPost} className="mb-8 flex gap-3">
        <input
          name="title"
          type="text"
          placeholder="Ajouter une tâche"
          className="flex-1 rounded border px-3 py-2"
        />
        <button className="rounded border px-4 py-2">Ajouter</button>
      </form>
  )
}
