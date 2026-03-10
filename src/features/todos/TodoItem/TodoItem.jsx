import "./TodoItem.css"
import Button from "../../../components/Button/Button.jsx"

function TodoItem({todo,deleteTodo,toggleTodo}){

  return(
    <div className="todo-item">

      <span
        className={todo.completed ? "completed" : ""}
        onClick={()=>toggleTodo(todo.id)}
      >
        {todo.title}
      </span>

      <Button onClick={()=>deleteTodo(todo.id)}>
        X
      </Button>

    </div>
  )
}

export default TodoItem
