import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div className='flex flex-row gap-4 text-xl place-content-evenly'>
        <NavLink to='/'>
            Home
        </NavLink>
        {/* <p className='text-[#646cff]'>|</p> */}
        <NavLink to='/pastes'>
            Pastes
        </NavLink>
    </div>
  )
}

export default Navbar