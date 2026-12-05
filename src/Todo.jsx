import { useState,useEffect } from 'react'
import './Todo.css'


function App() {
  
 const [initial,setInitial]=useState("")
 const[data,setData]=useState([])
 
 const getInput=(event)=>{
  console.log(event.target.value)
  setInitial(event.target.value)
 }
const getData = ()=>{
    console.log(initial)
    let store=[...data,initial]
    setData(store)
    setInitial("")
   }
const deleteTask=(index)=>{
  let filterData=data.filter((curElem,id)=>{
    return id != index
   })
   setData(filterData)

}

  return (
    <>
    <div className="container">
      <h2 className='heading'>To Do List</h2>
        
          <input className='inp' type='text' placeholder='Enter task' value={initial} onChange={getInput}/>
          <button onClick={getData} className='btn'>Save</button>
          {data.map((curVal,index)=>{
               return( 
                <>
                <div className='taskData'>
                  <p>{curVal}    <i id="deleteIcon" onClick={()=>deleteTask(index)}className="fa-duotone fa-solid fa-trash"></i> </p>

                </div>



                </>
               )
          })}
        
    </div>
  
     
    </>
  )
}


export default App
