import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../../../assets/logo (2).png'
import classes from './Logo.module.css'

const Logo = () => {
  return (
    <Link to="/" className={classes.logo}>
      <img src={logo} alt="logo" />
      <span className={classes.title}><h2>Vegefrucer</h2></span>
    </Link>
  )
}

export default Logo