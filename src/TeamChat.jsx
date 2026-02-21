import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function TeamChat(){

  const [messages,setMessages] = useState([]);
  const [text,setText] = useState("");

  const TEAM_ID = "TEMP"; // we fetch first team

  useEffect(()=>{
    fetchMessages();
  },[]);

  async function fetchMessages(){

    const { data } = await supabase
      .from("team_messages")
      .select("*")
      .limit(50);

    setMessages(data);
  }

  async function sendMessage(){

    const { data:userData } = await supabase.auth.getUser();
    const user = userData?.user;

    if(!user){
      alert("Login first");
      return;
    }

    await supabase
      .from("team_messages")
      .insert([{
        team_id: TEAM_ID,
        sender_id: user.id,
        message: text
      }]);

    setText("");
    fetchMessages();
  }

  return(
    <div>

      <h3>Team Chat</h3>

      {messages.map(m=>(
        <p key={m.id}>
          {m.sender_id}: {m.message}
        </p>
      ))}

      <input
        placeholder="Message"
        value={text}
        onChange={e=>setText(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>

    </div>
  );
}