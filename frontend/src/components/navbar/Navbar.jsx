import './navbar.css'
import { Link } from 'react-router-dom';
function Navbar() {

  return (
    <div className='navbar'>
      <div className='logo'>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJEXmjD_QSkHzbXrPIKiCuuu0hUSFE1fGfOw&s" alt="logo" /></div>
      <div className='pages'>
        <ul>
          <li><Link to={'/home'}>home</Link></li>
          <li><Link to={'/about'}>about</Link> </li>
          <li><Link to={"/services"}>services</Link></li>
          <li><Link to={"/contact"}>contact</Link></li>
        </ul>
      </div>

      <div className='button'>
      <Link to={"/"}> <button>login</button></Link> 
      <Link to={"/signup"}> <button>signup</button></Link> 
      </div>
    </div>
  )
}

export default Navbar;

