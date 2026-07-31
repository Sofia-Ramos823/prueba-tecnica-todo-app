import { useState } from "react";

function TodoForm({ addTask }) {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() === "") return;

    addTask(title);

    setTitle("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label htmlFor="task">Nueva tarea</label>

      <div className="form-group">
        <input
          id="task"
          type="text"
          placeholder="Escribe una tarea..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button type="submit">Agregar</button>
      </div>
    </form>
  );
}

export default TodoForm;