import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";






function LoginPage(){
    const{ login,user}=useContext(AuthContext);
    const [username,setUsername]=useState("");
    const [password,setPassword]=useState("");
    const navigate=useNavigate();


    const handleSubmit=async(e)=>{
        e.preventDefault();
        await login();
      
        navigate("/dashboard");
    

    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="username"  value={username} onChange={(e)=>setUsername(e.target.value)}/>
            <input type="password" placeholder="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <button type="submit">Login</button>
        </form>
    )
}

export default LoginPage;