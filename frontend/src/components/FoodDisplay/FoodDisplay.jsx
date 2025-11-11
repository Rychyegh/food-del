import React, { createContext, useContext } from 'react'
import './FoodDisplay.css'
// import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'
import { food_list } from '../../assets/assets'

const FoodDisplay = ({category}) => {
     const foodList = useContext(createContext(food_list))

  return (
    <div className='food-display' id='food-display'>
        <h2>
            Top dishes near you
        </h2>
        <div className="food-display-list">
            {
                foodList.map((item,index)=>{
                    if (category==="All" || category===item.category) {
                        return <FoodItem key={index} id={item._id} name={item.name} description={item.description} price={item.price} image={item.image}/>
                    }
                    
                    
                })}
            
        </div>

    </div>
  )
}

export default FoodDisplay