function TodoItem({ task, toggleTask, deleteTask }) {
  return (
    <article className="todo-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        {task.title}
      </span>

 <button
  aria-label="Eliminar tarea"
  onClick={() => deleteTask(task.id)}
>
  Eliminar
</button>
    </article>
  );
}

export default TodoItem;