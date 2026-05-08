

import Form from "./Form";
import { useState } from "react";
import { toast } from "react-toastify";
import TodoList from "./TodoList";

export default function Todo(){

const [todos,setTodos] = useState([])

const [editIndex,setEditIndex] = useState(null)
const [editText,setEditText] = useState("")

function startEdit(index){
    setEditIndex(index)
    setEditText(todos[index].text)
}

function updateTodo(index){

const trimmed = editText.trim()

if(trimmed === ""){
toast.error("Task cannot be empty")
return
}

const validText = /^[A-Za-z ]+$/

if(!validText.test(trimmed)){
toast.error("Only letters allowed")
return
}

const duplicate = todos.some(
(t,i)=> i !== index && t.text.toLowerCase() === trimmed.toLowerCase()
)

if(duplicate){
toast.error("Task already exists")
return
}

const updated = [...todos]

updated[index].text = trimmed

setTodos(updated)

setEditIndex(null)

toast.success("Task updated successfully")

}

function deleteTodo(index){
    const updated = todos.filter((_,i)=> i!==index)
    setTodos(updated)
    toast.success("Task deleted successfully")
}

function toggleComplete(index){

const updated = [...todos]

updated[index] = {
  ...updated[index],
  completed: !updated[index].completed
}

updated.sort((a,b)=> a.completed - b.completed)

setTodos(updated)

}


return(
<div>

<Form todos={todos} setTodos={setTodos}/>

<TodoList
todos={todos}
deleteTodo={deleteTodo}
editIndex={editIndex}
editText={editText}
setEditText={setEditText}
startEdit={startEdit}
updateTodo={updateTodo}
toggleComplete={toggleComplete}

/>

</div>
)

}