
import { useState } from "react";
import { toast } from "react-toastify";
import styles from './form.module.css';
export default function Form({todos,setTodos}){
    const[todo,setTodo]=useState("")  

 function handleSubmit(e){
e.preventDefault()

const trimmed = todo.trim()

if(trimmed === ""){
toast.error("Task cannot be empty")
return
}

const validText = /^[A-Za-z ]+$/

if(!validText.test(trimmed)){
toast.error("Only letters allowed. No numbers or symbols.")
return
}

const duplicate = todos.some(
(t)=> t.text.toLowerCase() === trimmed.toLowerCase()
)

if(duplicate){
toast.error("Task already exists")
return
}

setTodos([...todos,{text:trimmed,completed:false}])

toast.success("Task added successfully")

setTodo("")
}
    return(
        <div>
             <form 
            className={styles.todoform} 
            onSubmit={handleSubmit}>
                <div className={styles.inputContainer}>
                    <input className={styles.modernInput} 
                             onChange={(e)=>setTodo(e.target.value)}
                             type="text"
                              value={todo}
                               placeholder=" Enter todo items... " />
            <button
             className={styles.modernButton}
             type="submit">Add</button>
                </div>
                            
                        </form>
        </div>
    );
}