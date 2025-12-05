import React, { useState } from 'react'

const App = () => {

  const [count, setCount] = useState(0)

  const incrementNum = () => {
    setCount(count + 1)
  }

  const decrementNum = () => {
    setCount(count - 1)
  }
  const resetNum = () => {
    setCount(0)
  }

  return (
    <div className='bg-blue-100 m-10 p-5 flex flex-col justify-center items-center rounded-lg shadow-lg gap-1'>
      <h2>This is the counter !</h2>
      <h3 className='w-10 h-10 bg-blue-200 flex justify-center align-center'>{count}</h3>
      <button className='w-full h-10 bg-blue-400 rounded' onClick={incrementNum}>Increment</button>
      <button className='w-full h-10 bg-blue-400 rounded' onClick={decrementNum}>Decrement</button>
      <button className='w-full h-10 bg-blue-400 rounded' onClick={resetNum}>Reset</button>
    </div>
  )
}

export default App
