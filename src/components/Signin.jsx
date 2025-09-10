import React, { useState } from 'react'

const Signin = () => {
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-4 card shadow p-4 text-center">
      <h1>Sign in</h1>
      <form >
        <input type="email"
        className='form-control'
        placeholder='Enter your email here...'
        required
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        /> <br />
        {email}
        <input type="text"
        className='form-control'
        placeholder="Verify your password here"
        required
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        /> <br /> 
       {password}

       <button type='submit' className='btn btn-primary' >Signin</button>

      </form>
        </div>    
    </div>
  )
}

export default Signin
