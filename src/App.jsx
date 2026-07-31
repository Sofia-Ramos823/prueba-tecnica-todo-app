import { useState } from "react";
import Header from "./components/Header";
import TodoForm from "./components/TodoForm";
import FilterButtons from "./components/FilterButtons";
import TodoList from "./components/TodoList";
import tasksData from "./data/tasks.json";

function App() {
  const [tasks, setTasks] = useState(tasksData);
  const [filter, setFilter] = useState("all");

  const addTask = (title) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  };
  
  const toggleTask = (id) => {
  setTasks(
    tasks.map((task) =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
};

const deleteTask = (id) => {
  setTasks(tasks.filter((task) => task.id !== id));
};

const filteredTasks = tasks.filter((task) => {
  if (filter === "pending") {
    return !task.completed;
  }

  if (filter === "completed") {
    return task.completed;
  }
  console.log("Filtro:", filter);
  
  return true;

});

  return (
    <main className="container">
      <Header />

      <TodoForm addTask={addTask} />


      <FilterButtons
        filter={filter}
        setFilter={setFilter}
      />

     <TodoList
      tasks={filteredTasks}
      toggleTask={toggleTask}
      deleteTask={deleteTask}
    />
    </main>
  );

  
}



export default App;