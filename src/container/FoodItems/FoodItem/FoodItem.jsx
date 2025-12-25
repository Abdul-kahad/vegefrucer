import React from 'react'
import classes from './FoodItem.module.css'

const FoodItem = (props) => {
  return (
        <div className={classes.vegetable_card}>
            <div className={classes.price}>
                <p>Price: <strong>₵{props.price}</strong></p>
            </div>

            <div className={classes.img_div}>
                <img src={props.image} alt="vegetables-item"></img>
            </div>
            
            <div className={classes.vegetable_info}>
                <h3>{props.name}</h3>
                <div className={classes.add_or_remove}>
                    <button className={classes.remove} onClick={props.removeItm}>-</button>
                    <button className={classes.add} onClick={props.addItem}>+</button>
                </div>
            </div>
        </div>
  )
}

export default FoodItem