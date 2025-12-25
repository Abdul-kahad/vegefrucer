import React from 'react'
import classes from './Hero.module.css'
import heroimg from '../../assets/hero.jpg'

const Hero = () => {
  return (
    <section className={classes.hero} style={{backgroundImage: `url(${heroimg})`}}>
        <h1 className={classes.opening_msg}>GET YOUR FRESH <span className={classes.fruits}>FRUITS</span>, <span className={classes.vegetables}>VEGETABLES</span>, AND <span className={classes.cereals}>CEREALS</span></h1>
        <p>We keep it Fresh, You take it Fresh</p>
    </section>
  )
}

export default Hero