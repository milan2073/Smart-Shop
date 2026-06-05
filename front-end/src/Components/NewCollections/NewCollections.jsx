import React, {useEffect, useState} from 'react'
import './NewCollections.css'
import Item from '../Item/Item'
import localProducts from '../Assets/all_product'


const NewCollections = () => {

  const [new_collection,setNew_collection] = useState([]);

  useEffect(()=>{
    fetch('http://localhost:4000/newcollections')
      .then((response)=>response.json())
      .then((data)=>{
        if (Array.isArray(data) && data.length > 0) {
          setNew_collection(data);
        } else {
          setNew_collection(localProducts.slice(-8));
        }
      })
      .catch(()=>{
        setNew_collection(localProducts.slice(-8));
      });
  },[])

  return (
    <div className='new-collections'>
      <h1>NEW COLLECTIONS</h1>
      <hr/>
      <div className="collections">
       {new_collection.map((item,i)=>{
       return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
       
       })}
      </div>
    </div>
  )
}

export default NewCollections
