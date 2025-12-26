import React, { useState } from 'react'


const App = () => {
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  }
  const decreaseCount = () => {
    setCount(count - 1);
  }
  const jumpedByFive = () => {
    setCount(count + 5);
  }
  return (
    <div className='counter'>
      <div className='main'>
        <h1>{count}</h1>
        <button onClick={increaseCount}>increase</button>
        <button onClick={decreaseCount}>decrease</button>
        <button onClick={jumpedByFive}>jump by 5+</button>
      </div>
    </div>
  )
}

export default App