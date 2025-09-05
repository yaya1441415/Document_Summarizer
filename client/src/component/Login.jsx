import React, { useEffect,  useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom';
import axios from "axios"
import "../styles/LoginStyle.css"
import Dashboard from './dashboard';
import Navbar from './Navbar';


export default function Login() {
    const [form, setForm] =  useState({email:'', password:''});
    const [user, setUser] = useState(null);
    const [error, setError] = useState("");
    const navigat = useNavigate();

    useEffect(()=>{
        axios.get('http://localhost:5000/api/auth/profile',{withCredentials:true})
            .then(res => setUser(res.data))
            .catch(err => console.log("Not logged in", err))
    }, []);

    const handleChange = (e)=>{

        setForm({...form, [e.target.name]: e.target.value})

    };

    const handleSubmit = async (e) => {

        e.preventDefault()
        setError("");

        try{

            const res = await axios.post('http://localhost:5000/api/auth/login',form)
            localStorage.setItem('token', res.data.token);
            setUser(res.data);
            console.log(user)

        }catch(err){

            console.log(err)
            setError("Invalid email or password. Please try again.");

        }
    }


  return (
    user ? (
        <Navbar user = {user}/>
    ) : (
        <div className='login-page'>
            <div className='login-container'>
                <h2 className='title'>Welcom Back</h2>
                <p className='describe'>Sign in to continue</p>
                <div className='loginBox'>
                    
                    
                    <form onSubmit={handleSubmit}>
                        <input
                            type='email'
                            name='email'
                            placeholder='Email'
                            onChange={handleChange}
                            required
                        />
                        <input
                            type='password'
                            name='password'
                            placeholder='Password'
                            onChange={handleChange}
                            required
                        />
                        {error && <p className="error-message">{error}</p>}
                        <button type = "submit">Login</button>

                        <div className='forgot'>
                            <Link className="forgot-link" to = "/register">Register</Link>
                        </div>
                    </form>
                
                </div>
            </div>
        </div>
    )
  )
}
