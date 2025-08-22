import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  // Fetch todos on load
  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    let { data, error } = await supabase.from("todos").select("*").order("created_at", { ascending: false });
    if (error) console.error(error);
    else setTodos(data);
  }

  async function addTodo(e) {
    e.preventDefault();
    if (!task) return;
    console.log(task)
    let { error } = await supabase.from("todos").insert([{ task }]);
    if (error) console.error(error);
    else {
      setTask("");
      fetchTodos(); 
    }
  }

  return (
    <div style={{ margin: "2rem" }}>
      <h1>📝 Supabase Todo App</h1>

      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={{ padding: "8px", width: "200px" }}
        />
        <button type="submit" style={{ marginLeft: "10px", padding: "8px" }}>
          Add
        </button>
      </form>

      <ul style={{ marginTop: "20px" }}>
        {todos.map((t) => (
          <li key={t.id}>{t.task}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
