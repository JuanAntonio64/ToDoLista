import "./Header.css";

function Header({ filter, setFilter, onAddTask }) {

  return (
    <header className="app-header">

      <div className="header-wrapper">

        <div className="header-left">
          <h1 className="app-logo">ToDoLista Personal</h1>
        </div>

        <div className="header-right">

          <button
            className={`header-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            Todas
          </button>

          <button
            className={`header-btn ${filter === "pending" ? "active" : ""}`}
            onClick={() => setFilter("pending")}
          >
            Pendientes
          </button>

          <button
            className={`header-btn ${filter === "completed" ? "active" : ""}`}
            onClick={() => setFilter("completed")}
          >
            Completadas
          </button>

          <button
            className="header-add-btn"
            onClick={onAddTask}>
            + Nueva tarea
          </button>

        </div>

      </div>

    </header>
  );
}

export default Header;