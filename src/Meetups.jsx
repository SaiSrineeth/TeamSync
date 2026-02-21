import { useState } from "react";
import { supabase } from "./supabaseClient";

export default function Meetups(){

  const [title,setTitle] = useState("");
  const [mode,setMode] = useState("Online");

  async function addMeet(){
    await supabase.from("team_meetups").insert([{
      team_id:"TEMP",
      title,
      mode
    }]);
    alert("Meet Added");
  }

  return(
    <div>

      <h3>Meetups</h3>

      <input
        placeholder="Meet Title"
        onChange={e=>setTitle(e.target.value)}
      />

      <select onChange={e=>setMode(e.target.value)}>
        <option>Online</option>
        <option>Offline</option>
      </select>

      <button onClick={addMeet}>Add Meet</button>

    </div>
  );
}