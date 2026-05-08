import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./components/Header"
import Todo from "./components/Todo"
import './components/App.css'
function App() {
  
  return (
    <div className="App">
      <Header/>
   <Todo/>
   <ToastContainer position="top-right"/>
   
    </div>
  )
}

export default App
