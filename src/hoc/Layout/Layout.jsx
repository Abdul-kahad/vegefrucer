import React from 'react'
import Header from './Header/Header'
import Footer from './Footer/Footer'
import classes from './Layout.module.css'
import ProductSummary from '../../components/UI/ProductSummary/ProductSummary'


const Layout = (props) => {
  return (
   <div className={classes.Layout}>
      <Header />
      <ProductSummary />
      {props.children}
      <Footer />
   </div>
  )
}

export default Layout