import React from 'react'
import classes from './Footer.module.css'
import AboutUs from '../../../components/Navigations/AboutUs/AboutUs'
import PartnerWithUs from '../../../components/Navigations/PartnerWithUs/PartnerWithUs'
import ContactUs from '../../../components/Navigations/ContactUs/ContactUs'

const Footer = () => {
  return (
    <footer className={classes.footer}>
        <AboutUs/>
        <PartnerWithUs />
        <ContactUs />
    </footer>
  )
}

export default Footer