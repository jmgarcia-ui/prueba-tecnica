import {useState} from 'react'

function App() {
  
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Counter</h1>
      <button onClick={()=>{
        setCount(count + 1);
        if(count >= 20){
          alert('superaste el maximo permitido')
        }
      }}>
        sumar
      </button>
      <br />
      <button onClick={()=>{
        setCount(count - 1);
        if(count <= 0){
          alert('superaste el minimo permitido')
        }
      }}>
        restar
      </button>
      <br />
      <button onClick={()=>{
        setCount(0);
        
      }}>
        Reset
      </button>
      <h2>{count}</h2>
    </div>
  )
}

export default App
