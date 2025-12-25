import React from 'react'
import classes from './ContactUs.module.css'
import Socials from './Socials/Socials'

const ContactUs = () => {
  return (
     <div className={classes.contact_us}>
            <h4>Contact Us</h4>
            <ul>
                <li><a href="#">+233 (0) 599 16 4988</a></li>
                <li><a href="#">abdulkahad0500@gmail.com</a></li>
                <li><a href="#">Tamale N/R Hausa Zongo</a></li>
            </ul>
           <Socials />
        </div>
  )
}

export default ContactUs