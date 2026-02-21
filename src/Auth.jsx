import { useState } from "react";
import { supabase } from "./supabaseClient";

export default function Auth(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [name,setName] = useState("");

  async function register(){
    const { data, error } = await supabase.auth.signUp({
      email,
      password
    });

    if(error){
      alert(error.message);
      return;
    }

    await supabase.from("profiles").insert([{
      id: data.user.id,
      name,
      skills: [],
      preferred_phases: [],
      availability: "Evenings"
    }]);

    alert("Registered Successfully");
  }

  async function login(){

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if(error){
      alert(error.message);
    }else{
      alert("Login Successful");
    }
  }

  return(
    <div>
      <h2>Auth</h2>

      <input
        placeholder="Name"
        onChange={e=>setName(e.target.value)}
      />

      <input
        placeholder="Email"
        onChange={e=>setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e=>setPassword(e.target.value)}
      />

      <br/><br/>

      <button onClick={register}>Register</button>
      <button onClick={login}>Login</button>

    </div>
  );
}