import React from 'react'
import classes from './AboutUs.module.css'
import Logo from '../../../assets/logo (3).png'

const AboutUs = () => {
  return (
    <div className={classes.about_us}>
            <ul>
                <li><a href="#">
                        <div className={classes.logo}>
                            <img src={Logo}alt="logo"></img>
                        </div>
                    </a>
                </li>
                <li><a href="#">Fruits</a></li>
                <li><a href="#">Vegetables</a></li>
                <li><a href="#">Cereals</a></li>
            </ul>
        </div>
  )
}

export default AboutUs