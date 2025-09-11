import axios from 'axios';
import React, { useState } from 'react'
import Loader from './Loader'; // import the loader
import "./stylings/Button.css"; // import the new button styles

const Signup = () => {
  // hooks  to capture different state 
  const[username,setUsername]=useState("");
  const [email,setEmail]=useState("")
  const[phone,setPhone]= useState("")
  const[password,setPassword] = useState("")
  
  // state for UI
  const[loading,setLoading] =useState(false)
  const[success,setSuccess] =useState("")
  const[error,setError] =useState("")

  // Create a function that handles the submit action
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true); // show loader immediately
  
    try {
      const data = new FormData();
      data.append("username", username);
      data.append("email", email);
      data.append("phone", phone);
      data.append("password", password);
  
      const response = await axios.post(
        "https://crusty03.pythonanywhere.com/api/signup",
        data
      );
  
      // Force loader to stay for 3 seconds before hiding
      setTimeout(() => {
        setLoading(false);
        setSuccess("User registered successfully ✅");
        setError("");
  
        // Clear input fields
        setUsername("");
        setEmail("");
        setPhone("");
        setPassword("");
      }, 3000);
    } catch (err) {
      setTimeout(() => {
        setLoading(false);
        setError("❌ Sorry, Registration failed. Please try again...");
        setSuccess("");
      }, 3000);
    }
  };
  
  
  return (
    <div className="row justify-content-center mt-4">
      <div className="col-md-6 card shadow p-4 text-center">
        <h1> Sign up </h1>

        {/* Loader */}
        {loading && <Loader />}

        {/* Messages */}
        {success && <p className="text-success">{success}</p>}
        {error && <p className="text-danger">{error}</p>}

        <form onSubmit={submit}>
          <input 
            type="text" 
            className="form-control"
            required
            placeholder='Enter the username here...'
            value={username}
            onChange={(e)=>setUsername(e.currentTarget.value)}
          /> <br />

          <input 
            type='email'
            className='form-control'
            required
            placeholder="Enter the Email Address here"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          /><br />

          <input 
            type="number" 
            className='form-control'
            required
            placeholder='Enter your Phone number here'
            value={phone}
            onChange={(e)=>setPhone(e.target.value)}
          /><br />

          <input 
            type="password" 
            className='form-control'
            required
            placeholder='Enter your Password here'
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          /><br />

          <button 
          type="submit" 
          className="signup-btn"
          disabled={loading}  // prevent multiple clicks
          >
          {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Signup
