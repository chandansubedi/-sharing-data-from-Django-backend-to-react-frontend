import React, {useState,useEffect} from 'react'
import axios from "axios";

export default function Home() {
  const [username, setUsername] = useState("")
  const [isLoggedIn, setLoggedIn] = useState(false)
  useEffect(() => {
    const checkLoggedInUser = async () => {
      try{  
        const token = localStorage.getItem("accessToken");
        if (token) {
          const config = {
            headers:
             { "Authorization": `Bearer ${token}`
             }
          };
          const response = await axios.get('http://127.0.0.1:8000/accounts/user/', config);
          console.log("User data:", response.data , "login bhayo ");
          setLoggedIn(true);
          setUsername(response.data.username);
        } else {
          console.log("log in bhakai chaina");
          setLoggedIn(false);
          setUsername("");

        }
      }
      catch(error){
        console.log('error aayo');

        setLoggedIn(false);
        setUsername("");
      }
    };
    checkLoggedInUser();

  }, [])
  const handleLogout = async () => {
    try{
      const refreshToken = localStorage.getItem("refreshToken");
      
      if (refreshToken) {
        await axios.post('http://127.0.0.1:8000/accounts/logout/', { 'refresh': refreshToken });
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        setLoggedIn(false);
        setUsername("");
        console.log("Logged out successfully");

      }

    }
    catch(error){
      console.log('error aayo logout ma');
    }
  }
  
  

  return (
    <div>
      
      <h1>Home</h1>
      {isLoggedIn ? (
        <>
        <h2>Welcome, {username}. thank for logging in !</h2>
        <button onClick={handleLogout}>Log Out</button>
        </>
      ) : (
        <h2>Please log in to continue.</h2>

      )} 
    </div>


  )
}

