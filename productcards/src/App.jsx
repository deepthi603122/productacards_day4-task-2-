import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App(){    
  
  

  let arr = [

  {
    id: 1,
    name: "iPhone 15",
    price: 79999,
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/71d7rfSl0wL.jpg"
  },

  {
    id: 2,
    name: "Samsung Galaxy S24",
    price: 74999,
    rating: 4.7,
    image: "https://m.media-amazon.com/images/I/71RVuBs3q9L.jpg"
  },

  {
    id: 3,
    name: "OnePlus 12",
    price: 64999,
    rating: 4.6,
    image: "https://m.media-amazon.com/images/I/71XNeka-BRL.jpg"
  },

  {
    id: 4,
    name: "Realme GT",
    price: 35999,
    rating: 4.5,
    image: "https://m.media-amazon.com/images/I/81CgtwSII3L.jpg"
  },

  {
    id: 5,
    name: "Redmi Note 13",
    price: 18999,
    rating: 4.4,
    image: "https://m.media-amazon.com/images/I/71tCOhEigtL.jpg"
  },

  {
    id: 6,
    name: "Vivo V30",
    price: 32999,
    rating: 4.3,
    image: "https://m.media-amazon.com/images/I/61k05QwLuML.jpg"
  },

  {
    id: 7,
    name: "Oppo Reno 11",
    price: 29999,
    rating: 4.2,
    image: "https://m.media-amazon.com/images/I/71yTvU9VgdL.jpg"
  },

  {
  id: 8,
  name: "Noise Earbuds",
  price: 1999,
  rating: 4.2,
  image: "https://m.media-amazon.com/images/I/61y2VVWcGBL._SX679_.jpg"
},

  {
    id: 9,
    name: "iQOO Neo 9",
    price: 34999,
    rating: 4.5,
    image: "https://m.media-amazon.com/images/I/61JS7lF2aqL.jpg"
  },

  {
  id: 10,
  name: "Boat Headphones",
  price: 3499,
  rating: 4.4,
  image: "https://m.media-amazon.com/images/I/61u1VALn6JL._SX679_.jpg"
},

  {
    id: 11,
    name: "MacBook Air M2",
    price: 99999,
    rating: 4.9,
    image: "https://m.media-amazon.com/images/I/71f5Eu5lJSL.jpg"
  },

  {
    id: 12,
    name: "HP Pavilion",
    price: 58999,
    rating: 4.4,
    image: "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08462943.png"
  },

  {
    id: 13,
    name: "Dell Inspiron",
    price: 62999,
    rating: 4.5,
    image: "https://m.media-amazon.com/images/I/71jG+e7roXL.jpg"
  },
{
  id: 14,
  name: "Boat Airdopes",
  price: 2499,
  rating: 4.3,
  image: "https://m.media-amazon.com/images/I/61KNJav3S9L._SX679_.jpg"
},
  {
    id: 15,
    name: "Asus ROG",
    price: 124999,
    rating: 4.8,
    image: "https://m.media-amazon.com/images/I/81vDZyJQ-4L.jpg"
  },

  {
    id: 16,
    name: "Boat Rockerz",
    price: 1999,
    rating: 4.1,
    image: "https://m.media-amazon.com/images/I/61u1VALn6JL.jpg"
  },

  {
    id: 17,
    name: "Sony Headphones",
    price: 8999,
    rating: 4.7,
    image: "https://m.media-amazon.com/images/I/61D4Z3yKPAL.jpg"
  },

  {
    id: 18,
    name: "Apple Watch",
    price: 45999,
    rating: 4.8,
    //image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/s10-case-unselect-gallery-1-202403"
     image: "https://m.media-amazon.com/images/I/71fwbMm1NBL._SX679_.jpg"
  },

  {
    id: 19,
    name: "Noise Smartwatch",
    price: 2999,
    rating: 4.2,
    image: "https://m.media-amazon.com/images/I/61TapeOXotL.jpg"
  },

  {
    id: 20,
    name: "Canon DSLR",
    price: 67999,
    rating: 4.6,
    image: "https://m.media-amazon.com/images/I/914hFeTU2-L.jpg"
  }

]

  let result=arr.map((item,ind)=>{

    // //dynamic color representing
    // let color=""
    // if(item.id==1){
    //   color="red"
    // }



    let color=""

    if(item.id==1){
      color="red"
    }

    else if(item.id==2){
      color="blue"
    }

     else if(item.id==3){
      color="green"
    }

     else if(item.id==4){
      color="yellow"
    }

     else if(item.id==5){
      color="violet"
    }

     else if(item.id==6){
      color="skyblue"
    }

    else if(item.id==7){
      color="orange"
    }

     else if(item.id==8){
      color="maroon"
    }

    else if(item.id==9){
      color="pink"
    }

    else if(item.id==10){
      color="gold"
    }

     else if(item.id==11){
      color="aquamarine"
    }

     else if(item.id==12){
      color="coral"
    }

     else if(item.id==13){
      color="beige"
    }

     else if(item.id==14){
      color="olive"
    }

     else if(item.id==15){
      color="plum"
    }

     else if(item.id==16){
      color="tan"
    }

     else if(item.id==17){
      color="teal"
    }

     else if(item.id==18){
      color="navy"
    }

     else if(item.id==19){
      color="brown"
    }

     else{
      color="silver"
    }




    return(
    <div className="card" key={item.id}  style={{border:`10px solid ${color}`}}>
      <img src={item.image} alt="image-not-found" className="img" />
      <h3><b>Product ID:</b> {item.id}</h3>
      <h2>Product name{item.name}</h2>
      <h3 style={{color:"yellow"}}>Price : {item.price}</h3>
      <p style={{color:"green"}}>Rating : {item.rating}</p>
  
    </div>
    )
  })

  return (
    <div>
         <div className="hi">
          {result}
         </div>

      
      
                
    </div>
  )
}

export default App