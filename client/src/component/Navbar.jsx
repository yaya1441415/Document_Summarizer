import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import "../styles/NavbarStyle.css"
import Summary from './Summary';
import axios from "axios"
import Dashboard from './dashboard';
import { useNavigate } from 'react-router-dom';

function Navbar({user}) {
    console.log(user)
    const navigate = useNavigate()
    
    const [view, setView] = useState('home')
    let content;

    if(view === 'home') content = <Dashboard user = {user}/>
    else if (view === 'Summary') content = <Summary user = {user}/>

    const logOut = () =>{
        axios.post('http://localhost:5000/api/auth/logout',{},{ withCredentials: true })
            .then(()=>{
                
                // Redirect back to login page:
                console.log("hsshh")
                navigate('/');
            })
            .catch(err =>{
                console.error('Logout error:', err);
            })

    }
    

  return (
    <div>
        <nav className='menu'>
            <div className='leftmenu'>
                
                <Link to="/">S</Link>

            </div>
            <div className='items'>
                <ul className='nav-links'>

                    <li><button onClick={() => setView('home')}>Home</button></li>
                    <li><button onClick={() => setView('Summary')}>Summaries</button></li>
                    <li><button onClick={logOut}>Log Out</button></li>
                
                </ul>
            </div>

        </nav>
        <div className="main-content">
        {content}
      </div>
        
    </div>
  )
}

export default Navbar
