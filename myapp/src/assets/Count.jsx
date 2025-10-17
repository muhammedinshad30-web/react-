import{useState} from 'react'
import './Count.css'



function Count() {
let [color,newcolor]= useState(true)
 function col(){
  newcolor(!color)
 }
    
  return (
    <div style={{background:color ? "black":"white"}} className='Min'>
      <button onClick={()=>col()} className='Ap'>click me</button>
    </div>
  )
}

export default Count

