/**
 * 
 * 
 * HandelClick(onclick,)
 * Arrow function
 * 
 * 
 */
import './App.css'
import Counter from './lecture-3-(counter)0'
import Batsment from './lecture-4-(counter)'

function App() {
function handelClick(){
  alert('Are you Humen')
}

const handelClick3=()=>{
  alert("are you robot")
}
const handeladdd =(num) =>{
  const newNum = num + 5 ;
  alert (newNum); 
}
  return (
    <>
      <h1>Vite + React</h1>
      <button onClick={handelClick}>Click Me</button>
      <button onClick={function handelClick2(){alert('Plz click "OK" Button')}}>Click Me 1</button>

     <button onClick={handelClick3}>Click Me 2</button> 

      <button onClick={() => alert('click 3')}>Click Me 3</button>


      <button onClick={() => handeladdd(10)}>click Add</button>

      <h1>Lecture-39/3</h1>
      <Counter></Counter>
      <h1>Lecture-39/4</h1>
      <Batsment></Batsment>
    </>
  )
}

export default App
