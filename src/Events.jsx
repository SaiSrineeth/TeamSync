import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function Events(){

  const [events,setEvents] = useState([]);
  const [name,setName] = useState("");

  useEffect(()=>{
    fetchEvents();
  },[]);

  async function fetchEvents(){
    const { data } = await supabase
      .from("events")
      .select("*");
    setEvents(data);
  }

  async function addEvent(){
    await supabase.from("events").insert([{
      name,
      description:"Hackathon",
      date:"2025-03-10",
      organizer:"Campus"
    }]);
    fetchEvents();
  }

  return(
    <div>

      <h3>Hackathons</h3>

      <input
        placeholder="Event Name"
        onChange={e=>setName(e.target.value)}
      />

      <button onClick={addEvent}>Post</button>

      {events.map(e=>(
        <p key={e.id}>{e.name}</p>
      ))}

    </div>
  );
}