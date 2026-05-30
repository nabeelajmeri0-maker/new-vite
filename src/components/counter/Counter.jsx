// import React from 'react'

import { useState } from "react"
// import Button from "../button/Button"

function Counter() {
    const [count,setCount]=useState(0)
    const set=()=>setCount(count+1)
    const setdecr=()=>setCount(count-1)
    // console.log(count);
    
  return (
    <div>
      <h1>Counter is {count}</h1>
      <button title="increment" onClick={(set)} >click me</button>
      <button title="decrement" onClick={(setdecr)} >click me</button>
    </div>
  )
}

export default Counter
