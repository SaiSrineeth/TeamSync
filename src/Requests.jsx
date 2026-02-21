import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function Requests(){

  const [requests, setRequests] = useState([]);

  useEffect(()=>{
    fetchRequests();
  }, []);

  async function fetchRequests(){

    const { data } = await supabase
      .from("join_requests")
      .select("*");

    setRequests(data);
  }

  async function acceptRequest(r){

    // 1. Check if team exists
    let { data:team } = await supabase
      .from("teams")
      .select("*")
      .eq("project_id", r.project_id)
      .single();

    // 2. Create team if not exists
    if(!team){
      const { data:newTeam } = await supabase
        .from("teams")
        .insert([{ project_id:r.project_id }])
        .select()
        .single();

      team = newTeam;
    }

    // 3. Add member
    await supabase
      .from("team_members")
      .insert([{
        team_id: team.id,
        user_id: r.user_id
      }]);

    // 4. Update request status
    await supabase
      .from("join_requests")
      .update({ status:"accepted" })
      .eq("id", r.id);

    alert("User added to team");
  }

  return (
    <div>
      <h3>Join Requests</h3>

      {requests.map(r=>(
        <div key={r.id} style={{border:"1px solid gray",margin:10,padding:10}}>

          <p>User: {r.user_id}</p>
          <p>Project: {r.project_id}</p>
          <p>Status: {r.status}</p>

          {r.status!=="accepted" &&
            <button onClick={()=>acceptRequest(r)}>Accept</button>
          }

        </div>
      ))}
    </div>
  );
}