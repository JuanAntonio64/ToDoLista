import { useLocalStorage } from "./useLocalStorage"

export function useTodos(){

  const [todos,setTodos] = useLocalStorage("todos",[])

  const addTodo = (todo)=>{
    setTodos([...todos,todo])
  }

  const deleteTodo = (id)=>{
    setTodos(todos.filter(t=>t.id!==id))
  }

  const toggleTodo = (id)=>{
    const updated = todos.map(t =>
      t.id===id ? {...t,completed:!t.completed} : t
    )
    setTodos(updated)
  }

  return {todos,addTodo,deleteTodo,toggleTodo}
}
