import "./TodoFilters.css"

function TodoFilters({ filter, setFilter }) {

  return (
    <div className="filters">

      <button
        className={filter === "all" ? "active" : ""}
        onClick={() => setFilter("all")}
      >
        Todas
      </button>

      <button
        className={filter === "pending" ? "active" : ""}
        onClick={() => setFilter("pending")}
      >
        Pendientes
      </button>

      <button
        className={filter === "completed" ? "active" : ""}
        onClick={() => setFilter("completed")}
      >
        Completadas
      </button>

    </div>
  )
}

export default TodoFilters