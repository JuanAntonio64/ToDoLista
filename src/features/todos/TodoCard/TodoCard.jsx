import { motion } from "framer-motion"
import "./TodoCard.css"

function TodoCard({ todo, toggleTodo, deleteTodo, openTodo }) {

  const handleDelete = (e) => {
    e.stopPropagation()
    deleteTodo(todo.id)
  }

  const handleCheckbox = (e) => {
    e.stopPropagation()
    toggleTodo(todo.id)
  }

  return (
    <motion.div
      className="todo-card"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      onClick={() => openTodo(todo)}
    >

      <div className="todo-card-top">

        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleCheckbox}
        />

        <button
          className="delete-btn"
          onClick={handleDelete}
        >
          X
        </button>

      </div>

      <div className="todo-card-body">

        <h3 className={`todo-title-card ${todo.completed ? "completed" : ""}`}>
          {todo.title}
        </h3>

        <p className="todo-description-card">
          {todo.description}
        </p>

      </div>

    </motion.div>
  )
}

export default TodoCard