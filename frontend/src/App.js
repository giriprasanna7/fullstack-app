import React,{useEffect,useState} from "react";
function App(){
const [message,setMessage]=useState("");
useEffect(()=>{fetch("http://localhost:5000/users").then(r=>r.json()).then(d=>setMessage(d.message));},[]);
return(<div><h1>Jenkins CI/CD Full Stack Application</h1><h2>{message}</h2></div>);
}
export default App;