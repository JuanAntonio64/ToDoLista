import "./App.css"
import Container from "./components/Container/Container.jsx"
import TodoPage from "./features/todos/TodoPage/TodoPage.jsx"
import Header from "./components/Header/Header.jsx";

function App() {
  return (
    <div className="app">
      <TodoPage />
    </div>
  )
}

export default App
