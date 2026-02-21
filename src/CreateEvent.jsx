import { useState } from "react";
import { supabase } from "./supabaseClient";

export default function CreateEvent(){

  const [name,setName] = useState("");
  const [description,setDescription] = useState("");
  const [date,setDate] = useState("");

  async function createEvent(){

    await supabase.from("events").insert([{
      name,
      description,
      date,
      organizer:"Campus"
    }]);

    alert("Event Created");
  }

  return(
    <div>
      <h2>Create Hackathon</h2>

      <input placeholder="Name"
        onChange={e=>setName(e.target.value)} />

      <textarea placeholder="Description"
        onChange={e=>setDescription(e.target.value)} />

      <input type="date"
        onChange={e=>setDate(e.target.value)} />

      <button onClick={createEvent}>Create</button>
    </div>
  );
}