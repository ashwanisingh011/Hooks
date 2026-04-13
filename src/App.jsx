import { useState } from "react"

function App() {
  let [counter, setCounter] = useState(15)
  
  const addValue = () => {
    setCounter(counter + 1)
  }
  const removeValue = () => {
    if(counter > 0){
      setCounter(counter - 1)
    }
    else{
      alert("Value cannot be less than 0")
    }
  }
  return (
   <>
      <button onClick={addValue}>Add Value {counter}</button> 
      <br />
      <button onClick={removeValue}>Remove Value {counter}</button>
   </>
  )
}

export default App
