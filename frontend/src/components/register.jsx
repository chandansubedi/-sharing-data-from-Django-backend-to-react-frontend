
import React, {useState} from 'react'
import axios from 'axios'

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password1: '',
    password2: ''
  });
  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    console.log(formData) 
  }
  const [isLoading, setIsLoading] = useState(false);
  const handleSubmit = async (e)=>{
    e.preventDefault();
    if(isLoading){
      return
    }
    setIsLoading(true);

    try {
      const response = await axios.post('http://127.0.0.1:8000/accounts/register/',formData)
      console.log("Success !!",response.data)
  }
  catch (error) {
      console.log("Error  during registration!!",error.response.data)
  }}



  return (
    <div>
      <h1>Register:</h1>
      <form >
        <label >Username:</label>
        <input type="text" name='username' placeholder='Username' value={formData.username} onChange={handleChange} />
        <br />
        <label >Email:</label>
        <input type="email" placeholder='Email' name='email' value={formData.email} onChange={handleChange} />  
        <br />
        <label >Password:</label>
        <input type="password" name='password1' placeholder='Password' value={formData.password1} onChange={handleChange} />  
        <br />
        <label >Confirm Password:</label>
        <input type="password" placeholder='Confirm Password' name='password2' value={formData.password2} onChange={handleChange} />  
        <br />

        <button type='submit' disabled={isLoading}  onClick={handleSubmit} >Register</button>

      </form>
    </div>
  )
}
