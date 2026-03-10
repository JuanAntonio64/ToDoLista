import { useState } from "react"
import "./TodoForm.css"

function TodoForm({ addTodo }) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!title.trim()) return

    addTodo({
      title,
      description,
      completed: false
    })

    setTitle("")
    setDescription("")
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button>Agregar</button>
    </form>
  )
}

export default TodoForm