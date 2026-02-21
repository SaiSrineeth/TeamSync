import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function MatchUsers(){

  const [matches,setMatches] = useState([]);

  useEffect(()=>{
    runMatch();
  },[]);

  async function runMatch(){

    // get first project
    const { data:projects } = await supabase
      .from("projects")
      .select("*")
      .limit(1);

    const project = projects[0];

    // get all profiles
    const { data:profiles } = await supabase
      .from("profiles")
      .select("*");

    const ranked = profiles.map(p=>{

      const common = p.preferred_phases
        ?.filter(ph=>project.required_phases.includes(ph)) || [];

      const score = common.length / project.required_phases.length;

      return {
        name: p.name,
        score
      };
    });

    ranked.sort((a,b)=>b.score - a.score);

    setMatches(ranked);
  }

  return(
    <div>

      <h3>Phase Based Matching</h3>

      {matches.map((m,i)=>(
        <p key={i}>
          {m.name} → {m.score.toFixed(2)}
        </p>
      ))}

    </div>
  );
}