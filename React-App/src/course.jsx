import {useState} from 'react';
function Course(props){
       const [purchased, setPurchased] = useState(false);
       const [price, setPrice] = useState(props.price);
       function BuyCourse(discount){
         setPurchased(true);
         setPrice(price-discount);
       }
       return(    
           props.name && <div className = "card">
           <img src={props.image} alt="" width="200px"/>
           <h2>{props.name}</h2>
           <p>{price}</p>
           <button onClick = {() => {BuyCourse(20)}}>Discount</button>
           <button onClick = {() => props.delete(props.id)}>Delete</button>
           <p>{purchased}</p>
        </div>
     );
}
export default Course;
