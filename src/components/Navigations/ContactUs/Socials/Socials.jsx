import React from 'react'
import classes from './Socials.module.css'
import facebook from '../../../../assets/socials/facebook.png'
import instagram from '../../../../assets/socials/instagram.png'
import x from '../../../../assets/socials/x-icon.avif'

const Socials = () => {
  return (
     <div className={classes.socials}>
            <a href="#"><div className={classes.facebook}><img src={facebook} alt="facebook"></img></div></a>
            <a href="#"><div className={classes.instagram}><img src={instagram} alt="instagram"></img></div></a>
            <a href="#"><div className={classes.x}><img src={x} alt="x"></img></div></a>
    </div> 
  )
}

export default Socials