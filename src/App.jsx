import { useState } from 'react'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from "./component/Nav.jsx"
import ReactDom from "react-dom/client"
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from "./pages/Home.jsx"
import Search from './pages/Search.jsx'
import Notification from "./pages/Notification.jsx"
import Login from "./pages/Login.jsx"
import Create from "./pages/Create.jsx"
import Human from "./pages/Human.jsx"
import { useLocation } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0);
  


  return (
    <>
    <BrowserRouter>
    <Nav/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/search" element={<Search/>}/>
      <Route path="/notification" element={<Notification/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/create" element={<Create/>}/>
      <Route path="/human" element={<Human/>}/>

    </Routes>
      
    </BrowserRouter>
      

    </>
  )
}

export default App
