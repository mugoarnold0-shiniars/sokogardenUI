import React from 'react'
import { Link } from 'react-router-dom'
import "./stylings/Notfound.css"

const Notfound = () => {
  return (
    <div className='all'>
        <div className='notfoundcontainer'>
            <div className='glitch' data-text ="404">404</div>
            <div className='message'>Sorry Resource not found.Click 
                <Link to={"/"}>Go Home</Link>To take you back Home.
            </div>

        </div>
      
    </div>
  )
}

export default Notfound
