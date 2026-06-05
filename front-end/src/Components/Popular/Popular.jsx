import React,{useEffect, useState} from 'react'
import './Popular.css'
import Item from '../Item/Item'
import localProducts from '../Assets/all_product'

const Popular = () => {
const [popularProducts,setPopularProducts] = useState([]);

useEffect(()=>{
  fetch('http://localhost:4000/popularinwomen')
    .then((response)=>response.json())
    .then((data)=>{
      if (Array.isArray(data) && data.length > 0) {
        setPopularProducts(data);
      } else {
        setPopularProducts(localProducts.filter((item)=>item.category==='women').slice(0,4));
      }
    })
    .catch(()=>{
      setPopularProducts(localProducts.filter((item)=>item.category==='women').slice(0,4));
    });
},[])

  return (
    <div className='popular'>
      <h1>POPULAR IN WOMEN</h1>
      <hr/>

      <div className="popular-item">
     {popularProducts.map((item,i)=>{
     return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
     
     })}

      </div>
    </div>
  )
}

export default Popular
