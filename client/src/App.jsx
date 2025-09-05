import { useState } from 'react'
import Home from './component/home'
import Login from './component/Login'
import Register from './component/Register'
import { Routes, Route } from 'react-router-dom';
import Dashboard from './component/dashboard';
import Summary from './component/Summary';
import Navbar from './component/Navbar';
// import Analytics from './component/Analytics';

function App() {
 

  return (
    <Routes>

      <Route path='/' element={<Home/>} />
      <Route path = '/Login' element = {<Login/>}/>
      <Route path = '/Register' element = {<Register/>}/>

      <Route path='/User' element = {<Navbar/>}/>


      {/* <Route path = 'Analyze' element = {<Analytics/>} /> */}

    </Routes>
  )
}

export default App
