
import Login from "./components/login/Login"
import Navbar from "./components/navbar/Navbar"
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Signup from "./components/signup/Signup"
import Home from "./pages/home/Home"
import About from "./pages/about/About"
import Service from "./pages/services/Service"
import Contact from "./pages/contact/Contact"


function App() {
 

  return (
    <>
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route  path="/" element={<Login/>}/>
          <Route  path="/signup" element={<Signup/>}/>
          <Route  path="/home" element={<Home/>}/>
          <Route  path="/about" element={<About/>}/>
          <Route  path="/services" element={<Service/>}/>
          <Route  path="/contact" element={<Contact/>}/>

        </Routes>

      </BrowserRouter>

      
       
    </>
  )
}

export default App
