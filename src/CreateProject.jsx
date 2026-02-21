import { useState } from "react";
import { supabase } from "./supabaseClient";

export default function CreateProject(){

  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [phases,setPhases] = useState([]);

  function togglePhase(p){
    setPhases(prev =>
      prev.includes(p) ? prev.filter(x=>x!==p) : [...prev,p]
    );
  }

  async function createProject(){

    const { data:userData } = await supabase.auth.getUser();
    const user = userData?.user;

    if(!user){
      alert("Login first");
      return;
    }

    await supabase.from("projects").insert([{
      title,
      description,
      project_type:"Hybrid",
      required_skills:["React"],
      required_phases:phases,
      created_by:user.id
    }]);

    alert("Project Created");
  }

  return(
    <div>

      <h3>Create Project</h3>

      <input placeholder="Title"
        onChange={e=>setTitle(e.target.value)} />

      <textarea placeholder="Description"
        onChange={e=>setDescription(e.target.value)} />

      <p>Select Build Phases:</p>

      {["Design","Simulation","Fabrication","Coding","Testing","Documentation"]
        .map(p=>(
          <label key={p}>
            <input type="checkbox"
              onChange={()=>togglePhase(p)} />
            {p}
          </label>
      ))}

      <br/><br/>
      <button onClick={createProject}>Create</button>

    </div>
  );
}