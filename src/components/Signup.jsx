import axios from 'axios';
import React, { useState } from 'react'

const Signup = () => {
  // hooks  to capture different state 
  const[username,setUsername]=useState("");
  const [email,setEmail]=useState("")
  const[phone,setPhone]= useState("")
  const[password,setPassword] = useState("")
  // Add three additional hooks to manage the state of your application
  const[loading,setLoading] =useState("")
  const[success,setSuccess] =useState("")
  const[error,setError] =useState("")

  // Create a function that handles the submit action
  const submit = async(e) =>{
    // prevent the site from reloading when the person Signup
    e.preventDefault();
    // Update the loading hook with new message that the user shall see on the browser
    setLoading("Please wait we upload your data...")

    // Try and Catch
    try{
      // Create a form data object that will hold all the data from the hooks
      const data = new FormData();
      // Add the differen details into the new object created
      data.append("username",username)
      data.append("email",email)
      data.append("phone",phone)
      data.append("password",password)

      // Post ur data to the backend API
      const response = await axios.post("https://crusty03.pythonanywhere.com/api/signup",data)
      // Set back the loading hook  to default hook(empty)
      setLoading("")
      // we assume the regestratin process went on well so therefore update the sucess hook with a new message
      setSuccess("user registered successful")

      // Clear thhe hooks for them to take in new data
      setUsername("")
      setEmail("")
      setPhone("")
      setPassword("")


    }
    catch(error){
      // Set the loading hook back to default(empty)
      setLoading("")
      // Incase there is an error encountered during the registration process
      // update the error hook with a messagr
      setError("Sorry,Registration failed.An error has occured...")

    }
  }
  
  return (
    <div className="row justify-content-center mt-4">
      <div className="col-md-6 card shadow p-4 text-center">
      <h1> Sign up </h1>
      {loading}
      {success}
      {error}
      <form onSubmit={submit}>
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
        <input type="number" 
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
