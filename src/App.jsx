import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'


function App() {
  const [item, setItem] = useState([]);
  const [input, setInput] = useState("");

  const handleAdditem = () => {
    if(input.trim() === "") return;

    setItem(previousItem => [...previousItem, input]);
    setInput("");
  }

  const handleDeleteItem = (indexToRemove) => {
    setItem((prevItems) => prevItems.filter((_, index) => index !== indexToRemove)); //filter will give new array wich does not conatain the given index
  }

  return (
    <>
    <h8k-navbar header="Item List Manager"></h8k-navbar>  
    <div className='App'>
      <h3 className='text-2xl font-bold mb-4 text-grey-800 m-20'>Item list</h3>
      <div className='felx mb-60 ml-20'>
      <input 
        type='text'
        className='flex-1 m-5 border border-grey-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
        value={input}
        onChange={(e) => setInput(e.target.value)}//to save to changes into state
        placeholder='Enter Item'
        data-testid = 'input-field'
      />

      <button onClick={handleAdditem} className='bg-blue-300 text-white px-4 py-3 rounded-md hover:bg-blue-700 transition'
      >
        Add Item
      </button>
      </div>

      <ul data-testid = "item-list">
        {item.map((itme, index) => (
          <li key={index} className='flex justify-between items-center bg-grey-50 p-3 rounded border broder-grey-200 m-20'>
            {item}
            <button onClick={() => handleDeleteItem(index)} className='bg-white text-red-400 hover:bg-red-600 hover:text-white px-2 py-2 rounded-md border broder-grey-200 transition'>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
    </>
  )
}

export default App
