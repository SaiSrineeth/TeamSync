import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function ProjectList(){

  const [projects,setProjects] = useState([]);

  useEffect(()=>{
    fetchProjects();
  },[]);

  async function fetchProjects(){

    const { data } = await supabase
      .from("projects")
      .select("*");

    setProjects(data);
  }

  async function joinProject(projectId){

    const { data:userData } = await supabase.auth.getUser();
    const user = userData?.user;

    if(!user){
      alert("Login first");
      return;
    }

    const { error } = await supabase
      .from("join_requests")
      .insert([{
        user_id:user.id,
        project_id:projectId
      }]);

    if(error){
      alert(error.message);
    }else{
      alert("Join Request Sent");
    }
  }

  return(
    <div>

      <h3>All Projects</h3>

      {projects.map(p=>(
        <div key={p.id}
             style={{border:"1px solid gray",margin:10,padding:10}}>

          <h4>{p.title}</h4>
          <p>{p.description}</p>
          <p>Type: {p.project_type}</p>

          <button onClick={()=>joinProject(p.id)}>
            Join Project
          </button>

        </div>
      ))}

    </div>
  );
}