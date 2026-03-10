import {useState,useEffect} from "react"
import TodoForm from "../TodoForm/TodoForm.jsx"
import TodoCard from "../TodoCard/TodoCard.jsx"
import Modal from "../../../components/Modal/Modal.jsx"
import Header from "../../../components/Header/Header.jsx"
import {AnimatePresence} from "framer-motion"
import "./TodoPage.css"


function TodoPage(){
const [todos,setTodos]=useState(()=>{
const saved=localStorage.getItem("todos")
return saved?JSON.parse(saved):[]
})

const [filter,setFilter]=useState("all")
const [openAddModal,setOpenAddModal]=useState(false)
const [selectedTodo,setSelectedTodo]=useState(null)

useEffect(()=>{
localStorage.setItem("todos",JSON.stringify(todos))
},[todos])

const addTodo=(todo)=>{
const newTodo={id:Date.now(),...todo}
setTodos([...todos,newTodo])
setOpenAddModal(false)
}

const toggleTodo=(id)=>{
setTodos(
todos.map(todo=>
todo.id===id
?{...todo,completed:!todo.completed}
:todo
)
)
}

const deleteTodo=(id)=>{
setTodos(todos.filter(todo=>todo.id!==id))
}

const updateTodo=(updatedTodo)=>{
setTodos(
todos.map(todo=>
todo.id===updatedTodo.id
?updatedTodo
:todo
)
)
setSelectedTodo(null)
}

const filteredTodos=todos.filter(todo=>{
if(filter==="completed")return todo.completed
if(filter==="pending")return !todo.completed
return true
})

return(
<>
<Header filter={filter} setFilter={setFilter} onAddTask={()=>setOpenAddModal(true)}/>
<div className="todo-container">
<div className="todo-list">
<AnimatePresence>
{filteredTodos.map(todo=>(
<TodoCard key={todo.id} todo={todo} toggleTodo={toggleTodo} deleteTodo={deleteTodo} openTodo={setSelectedTodo}/>
))}
</AnimatePresence>
</div>
{openAddModal&&(
<Modal onClose={()=>setOpenAddModal(false)}>
<TodoForm addTodo={addTodo}/>
</Modal>
)}
{selectedTodo&&(
<Modal onClose={()=>setSelectedTodo(null)}>
<div className="edit-modal">
<h2>Editar tarea</h2>
<input value={selectedTodo.title} onChange={(e)=>setSelectedTodo({...selectedTodo,title:e.target.value})}/>
<textarea value={selectedTodo.description} onChange={(e)=>setSelectedTodo({...selectedTodo,description:e.target.value})}/>
<button onClick={()=>updateTodo(selectedTodo)}>Guardar</button>
</div>
</Modal>
)}
</div>
</>
)
}

export default TodoPage