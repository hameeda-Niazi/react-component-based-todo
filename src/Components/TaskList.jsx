import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, completeTask }) {
  return (
    <>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          completeTask={completeTask}
        />
      ))}
    </>
  );
}

export default TaskList;