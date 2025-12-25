import React from 'react'
import classes from './Hamburger_menu.module.css'
import hamburger_menu from '../../../assets/Hamburger_icon.svg.png'

const Hamburger_menu = ({ onClick }) => {
  return (
    <div className={classes.hamburgerMenu} onClick={onClick}>
        <img src={hamburger_menu} alt="hamburger-menu" />
    </div>
  )
}

export default Hamburger_menu