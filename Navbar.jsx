 import React from 'react'
import './Navbar.css';
import logo from '../../logo.png'; 

function Navbar() {
  return (
    <div className='navbar'>
      <img className='logo' src={logo} alt='StreamVerse logo'/>
      <img 
        className='avatar' 
        src='https://i.pinimg.com/736x/54/c6/1c/54c61cf7a35db1d073a60ffe1f8c7e79.jpg' 
        alt='Avatar'
      />
    </div>
  )
}

export default Navbar