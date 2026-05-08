import styles  from './todoItem.module.css';

export default function TodoItem({items,deleteTodo,index,
    editIndex,
editText,
setEditText,
startEdit,
updateTodo,
toggleComplete
}){
    function handleDelete(){
        deleteTodo(index)
    }
   return(

<div className={styles.item}>

<div className={styles.itemName}>

{editIndex === index ? (

<>
<input
value={editText}
onChange={(e)=>setEditText(e.target.value)}
/>

<button onClick={()=>updateTodo(index)}>
Save
</button>
</>

) : (

<>
<input
type="checkbox"
checked={items.completed}
onChange={()=>toggleComplete(index)}
/>

<span
style={{
textDecoration: items.completed ? "line-through" : "none"
}}
>
{items.text}
</span>

<span>

<button onClick={()=>startEdit(index)}>
Edit
</button>

<button
onClick={handleDelete}
className={styles.deleteButton}
>
x
</button>

</span>

</>

)}

</div>

</div>

)

}