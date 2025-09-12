import React, { useState } from 'react'
import Loader from './Loader'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


const Signin = () => {
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  // import useNavigate hook which will helpp u to move one page to the other
  const navigate = useNavigate()


  // create three additional hooks
  const[loading,setLoading]=useState(false)
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  // implement a function 
  const submit =async(e)=>{
    // prevent the site from reloading
    e.preventDefault();
    // update the loading hook with new message
    setLoading(true)
    try{
      const data = new FormData()
      data.append("email",email)
      data.append("password",password)
      // await for a response from the api
      const response = await axios.post("https://crusty03.pythonanywhere.com/api/signin",data)
      // set the loading to false so that it stops loading
      setLoading(false)
      
      console.log(response.data)
      if (response.data.message =="Login succesful"){
      localStorage.setItem("user",JSON.stringify(response.data.user))
        navigate("/")
          }
    else{
      setError(response.data.message)
    }
  }
    catch(error){
      // set the loading to false so that it stops loading
      setLoading(false)
      setError("An error occured....")

    }
  }

  return (
    <div className='row justify-content-center mt-4'>
      <div className="col-md-6 card shadow p-4 text-center">
      <h1> Enter your Signin Profile</h1>
      {loading && <Loader />}
      {success && <p className="text-success">{success}</p>}
      {error && <p className="text-danger">{error}</p>}
      <form onSubmit={submit}>
        <input type="email"
        className='form-control'
        placeholder='Enter your email here...'
        required
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        /> <br />
        {/* {email} */}
        <input type="password"
        className='form-control'
        placeholder="Verify your password here"
        required
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        /> <br /> 
       {/* {password} */}

       <button type='submit' className='btn btn-primary' >Login</button>

      </form>
        </div>    
    </div>
  )
}

export default Signin
