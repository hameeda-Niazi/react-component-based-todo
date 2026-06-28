function TaskItem({ task, deleteTask, completeTask }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        background: "#eee",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "5px",
      }}
    >
      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        {task.text}
      </span>

      <div>
        <button onClick={() => completeTask(task.id)}>
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;