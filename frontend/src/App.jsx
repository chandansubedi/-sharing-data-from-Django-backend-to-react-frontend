import { useState, useEffect } from 'react'
import { BrowserRouter ,Route, Routes } from 'react-router-dom'
import Home from './components/home'
import Register from './components/register'
import Login from './components/login'
import Logout from './components/logout'
import Layout from './components/layout'



function App() {

  return (
    <BrowserRouter> 
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path='register' element={<Register/>}/>
          <Route path='login' element={<Login/>}/>
          <Route path='logout' element={<Logout/>}/>
        </Route>



     </Routes>    
    </BrowserRouter>
  )
}

export default App

 