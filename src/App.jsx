import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Components/Home'
import Register from './Components/Register'
import 'bootstrap/dist/css/bootstrap.min.css'
import Login from './Components/Login'
import GetUSer from './Components/GetUSer'
import Protect from './Components/Protect'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/getuser' element={  <Protect><GetUSer/></Protect>}/>
     
</Routes>
    </BrowserRouter>
    </>
  )
}

export default App
