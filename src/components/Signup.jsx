import React, { useState } from 'react'

const Signup = () => {
  // hooks  to capture different state 
  const[username,setUsername]=useState("");
  const [email,setEmail]=useState("")
  const[phone,setPhone]= useState("")
  const[password,setPassword] = useState("")
  
  return (
    <div className="row justify-content-center mt-4">
      <div className="col-md-6 card shadow p-4 text-center">
      <h1> Sign up </h1>
      <form>
        <input type="text" 
        className="form-control"
        required
        placeholder='Enter the username here...'
        value={username}
        onChange={(e)=>setUsername(e.currentTarget.value)}
        /> <br />
         {/* {username}  */}

        <input type='email'
        className='form-control'
        required
        placeholder="Enter th Email Address here"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}

        /><br />
        {/* {email} */}
        <input type="text" 
        className='form-control'
        required
        placeholder='Enter your Phone number here'
        value={phone}
        onChange={(e)=>setPhone(e.target.value)}
       
        /><br />
        {/* {phone} */}
        <input type="text" 
        className='form-control'
        required
        placeholder='Enter your Password here'
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
       
        /><br />
        {/* {password} */}
        <button type='submit' className='btn btn-primary'>Signup</button>
        
       
        
      </form>
      </div>
    </div>
  )
}

export default Signup
