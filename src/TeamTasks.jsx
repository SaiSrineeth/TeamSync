import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function TeamTasks(){

  const [tasks,setTasks] = useState([]);
  const [title,setTitle] = useState("");

  useEffect(()=>{
    fetchTasks();
  },[]);

  async function fetchTasks(){
    const { data } = await supabase
      .from("team_tasks")
      .select("*");
    setTasks(data);
  }

  async function addTask(){
    await supabase.from("team_tasks").insert([{
      team_id:"TEMP",
      title
    }]);
    setTitle("");
    fetchTasks();
  }

  return(
    <div>

      <h3>Team Tasks</h3>

      <input
        placeholder="New Task"
        value={title}
        onChange={e=>setTitle(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      {tasks.map(t=>(
        <p key={t.id}>{t.title}</p>
      ))}

    </div>
  );
}