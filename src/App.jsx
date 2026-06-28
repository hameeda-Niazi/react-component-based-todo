import { useState, useEffect } from "react";
import InputBox from "./Components/InputBox";
import TaskList from "./Components/TaskList";
import Header from "./Components/Header";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));

    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const completeTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const clearAll = () => {
    setTasks([]);
  };

  return (
   
  <div
    style={{
      width: "500px",
      margin: "40px auto",
    }}
  >
    <Header />

    <InputBox
      task={task}
      setTask={setTask}
      addTask={addTask}
    />

    <TaskList
      tasks={tasks}
      deleteTask={deleteTask}
      completeTask={completeTask}
    />

    {tasks.length > 0 && (
      <button onClick={clearAll}>
        Clear All
      </button>
    )}
  </div>
);
  
}

export default App;