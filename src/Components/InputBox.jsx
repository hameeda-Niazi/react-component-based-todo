function InputBox({ task, setTask, addTask }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        marginBottom: "20px",
      }}
    >
      <input
        type="text"
        placeholder="Enter Task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={{
          flex: 1,
          padding: "10px",
          fontSize: "16px",
        }}
      />

      <button
        onClick={addTask}
        style={{
          padding: "10px 20px",
          background: "royalblue",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Add
      </button>
    </div>
  );
}

export default InputBox;