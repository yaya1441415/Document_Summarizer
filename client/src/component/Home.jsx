import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import '../styles/HomeStyle.css';


const Home = () => {

    const navigate = useNavigate()
    
    const handleChange = () => {
        navigate("/Login")
    } 

    


  return (
    <div className='homePage'>
        <nav className='navbar'>
            <a href='#section1'>Home</a>
            <a href='#section2'>Features</a>
            <a href='#section3'>Contact</a>
        </nav>

        <main className="scroll-snap-container">
            <section id="section1" className="snap-section section1">
                <h1 className='welcome'>Welcome</h1>
                <button 
                    className = 'loginButton'
                    onClick={()=>navigate("/Login")}
                
                >Login</button>
                <button 
                    className = 'registerButton'
                    onClick={()=>navigate("/Register")}
                >Register</button>
                
            </section>
            <section id="section2" className="snap-section section2">
                <div className='features'>
                    <h1>What are we?</h1>
                    <h2>
                        your personal sumariser, you have page you want to summarise, you want to only kbow what 
                        important, create an account get you summaries fast, cheap, and efficient. the summaries are
                        also saved and you can go back to them any time. 
                    </h2>

                </div>
                
            </section>
            <section id="section3" className="snap-section section3">
                <div className='contact'>
                    <h1>Contact</h1>
                    <h2>Yahya Ouchchen</h2>
                    <h3>Email: yahyaouchch@gmail.com</h3>
                    <h4>Phone Number: (360) 919-6392</h4>
                    
                    
                </div>
            </section>
        </main>
    </div>
  )
}

export default Home
