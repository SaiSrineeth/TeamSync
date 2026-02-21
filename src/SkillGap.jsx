import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function SkillGap(){

  const [missing,setMissing] = useState([]);

  useEffect(()=>{
    checkGap();
  },[]);

  async function checkGap(){

    // get first project
    const { data:projects } = await supabase
      .from("projects")
      .select("*")
      .limit(1);

    const project = projects[0];

    // get team
    const { data:teams } = await supabase
      .from("teams")
      .select("*")
      .eq("project_id", project.id);

    const team = teams[0];

    // get members
    const { data:members } = await supabase
      .from("team_members")
      .select("user_id")
      .eq("team_id", team.id);

    const userIds = members.map(m=>m.user_id);

    const { data:profiles } = await supabase
      .from("profiles")
      .select("skills")
      .in("id", userIds);

    const allSkills = profiles.flatMap(p=>p.skills || []);

    const gaps = project.required_skills
      .filter(s=>!allSkills.includes(s));

    setMissing(gaps);
  }

  return(
    <div>

      <h3>Skill Gap Detector</h3>

      {missing.length===0 ?
        <p>No skill gaps 🎉</p>
        :
        missing.map(s=><p key={s}>Missing: {s}</p>)
      }

    </div>
  );
}