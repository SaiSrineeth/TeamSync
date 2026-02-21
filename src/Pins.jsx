import { useState } from "react";
import { supabase } from "./supabaseClient";

export default function Pins(){

  const [title,setTitle] = useState("");
  const [link,setLink] = useState("");

  async function addPin(){
    await supabase.from("pinned_items").insert([{
      team_id:"TEMP",
      title,
      link
    }]);
    alert("Pinned");
  }

  return(
    <div>

      <h3>Pinned Links</h3>

      <input placeholder="Title" onChange={e=>setTitle(e.target.value)} />
      <input placeholder="Link" onChange={e=>setLink(e.target.value)} />

      <button onClick={addPin}>Pin</button>

    </div>
  );
}