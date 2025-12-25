import React, { Component } from 'react'
import classes from './FoodItems.module.css'
import FoodItem from './FoodItem/FoodItem'
import ProductSummary from '../../components/UI/ProductSummary/ProductSummary'

import carrot from '../../assets/items/carrot.jpg'
import potatoes from '../../assets/items/Potatoes.jpg'
import onions from '../../assets/items/onions.jpg'
import garlic from '../../assets/items/garlic.jpg'
import brocolli from '../../assets/items/broccoli.jpg'
import celery from '../../assets/items/celery.png'
import letuce from '../../assets/items/lettuce.jpg'
import greenPepper from '../../assets/items/greem-pepper.jpg'

import mango from '../../assets/items/mango.jpg'
import banana from '../../assets/items/bananas.jpg'
import orange from '../../assets/items/oranges-.jpg'
import grapes from '../../assets/items/grapes.jpg'

import maiz from '../../assets/items/maiz.jpg'
import rice from '../../assets/items/rice.png'
import wheat from '../../assets/items/wheat.jpg'

class FoodItems extends Component {
    state = {
        items: [
            {id: 0, name: 'carrot', price: 10, quantity: 0 },
            {id: 1, name: 'potatoes', price: 10, quantity: 0 },
            {id: 2, name: 'onoins', price: 5, quantity: 0 },
            {id: 3, name: 'garlic', price: 5, quantity: 0 },
            {id: 4, name: 'brocolli', price: 15, quantity: 0 },
            {id: 5, name: 'celery', price: 10, quantity: 0 },
            {id: 6, name: 'lettuce', price: 12, quantity: 0 },
            {id: 7, name: 'green pepper', price: 7, quantity: 0 },

            {id: 8, name: 'mango', price: 15, quantity: 0 },
            {id: 9, name: 'banana', price: 20, quantity: 0 },
            {id: 10, name: 'orange', price: 12, quantity: 0 },
            {id: 11, name: 'grapes', price: 7, quantity: 0 },
            {id: 12, name: 'maiz', price: 40, quantity: 0 },
            {id: 13, name: 'rice', price: 30, quantity: 0 },
            {id: 14, name: 'wheat', price: 14, quantity: 0 }
        ],
        showSummary: false 
    }

    addItemHandler = (itemId) => {
        this.setState((prevState) => ({
            items: prevState.items.map((item) => {
                if (item.id === itemId && item.quantity >= 0) {
                    return {
                        ...item,
                        quantity: item.quantity + 1
                    };
                }
                return item;
            })
        }), () => {
            const updatedItem = this.state.items.find(item => item.id === itemId);
            console.log(updatedItem);
        });
    };

    removeItemHandler = (itemId) => {
        this.setState((prevState) => ({
            items: prevState.items.map((item) => {
                if (item.id === itemId && item.quantity > 0) {
                    return {
                        ...item,
                        quantity: item.quantity - 1,
                    };
                }
                return item;
            })
        }), () => {
            const updatedItem = this.state.items.find(item => item.id === itemId);
            console.log(updatedItem);
        });
    };

    showSummaryHandler = () => {
        this.setState({ showSummary: true });
    }

    hideSummaryHandler = () => {
        this.setState({ showSummary: false });
    }

    getTotalItems = () => {
        return this.state.items.reduce((total, item) => total + item.quantity, 0);
    }

    render(){
        const vegetables = [
            { id:0, name: 'Carrot', price: '10', image: carrot },
            { id:1, name: 'Potatoes', price: '10', image: potatoes },
            { id:2, name: 'Onions', price: '5', image: onions },
            { id:3, name: 'Garlic', price: '5', image: garlic },
            { id:4, name: 'Brocolli', price: '15', image: brocolli },
            { id:5, name: 'Celery', price: '10', image: celery },
            { id:6, name: 'lettuce', price: '12', image: letuce },
            { id:7, name: 'Green Pepper', price: '7', image: greenPepper }
        ]

        const fruits = [
            { id:8, name: 'Mango', price: '15', image: mango },
            { id:9, name: 'Banana', price: '20', image: banana },
            { id:10, name: 'Orange', price: '12', image: orange },
            { id:11, name: 'Grapes', price: '7', image: grapes }
        ]

        const cereals = [
            { id:12, name: 'Maiz', price: '40', image: maiz },
            { id:13, name: 'Rice', price: '30', image: rice },
            { id:14, name: 'Wheat', price: '14', image: wheat }
        ]

        const totalItems = this.getTotalItems();
            
        return (
            <>
                <section className={classes.vegetables_sec}>
                    <h2>VEGETABLES</h2>
                    <div className={classes.vegetables_group}>
                        { vegetables.map((item) => (
                            <FoodItem 
                                addItem={() => this.addItemHandler(item.id)} 
                                removeItm={() => this.removeItemHandler(item.id)} 
                                key={item.id} 
                                name={item.name} 
                                price={item.price}  
                                image={item.image}
                            />
                        ))}
                    </div>
                </section>
                <hr />

                <section className={classes.vegetables_sec}>
                    <h2>FRUITS</h2>
                    <div className={classes.vegetables_group}>
                        { fruits.map((item, id) => (
                            <FoodItem 
                                addItem={() => this.addItemHandler(item.id)} 
                                removeItm={() => this.removeItemHandler(item.id)} 
                                key={id} 
                                name={item.name} 
                                price={item.price}  
                                image={item.image}/>
                        ))}
                    </div>
                </section>
                <hr />

                <section className={classes.vegetables_sec}>
                    <h2>CEREALS</h2>
                    <div className={classes.vegetables_group}>
                        { cereals.map((item, id) => (
                            <FoodItem 
                                addItem={() => this.addItemHandler(item.id)} 
                                removeItm={() => this.removeItemHandler(item.id)} 
                                key={id} 
                                name={item.name} 
                                price={item.price}  
                                image={item.image}/>
                        ))}
                    </div>
                </section>

                <div className={classes.cart_section}>
                    <button 
                        className={classes.cart_button}
                        onClick={this.showSummaryHandler}
                    >
                        🛒 View Cart {totalItems > 0 && `(${totalItems})`}
                    </button>
                </div>

                <ProductSummary 
                    items={this.state.items}
                    show={this.state.showSummary}
                    onClose={this.hideSummaryHandler}
                />
            </>
        )
    }
}

export default FoodItems