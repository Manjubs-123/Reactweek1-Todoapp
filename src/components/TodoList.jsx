
import TodoItem from "./Todoitem";
import styles from './todolist.module.css'

export default function TodoList({
todos,
deleteTodo,
editIndex,
editText,
setEditText,
startEdit,
updateTodo,toggleComplete
}){

return(
<div className={styles.list}>

{todos.map((items,index)=>(
<TodoItem
key={index}
items={items}
index={index}
deleteTodo={deleteTodo}
editIndex={editIndex}
editText={editText}
setEditText={setEditText}
startEdit={startEdit}
updateTodo={updateTodo}
toggleComplete={toggleComplete}
/>
))}

</div>
)

}