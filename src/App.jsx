import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CounterClass from './CounterClass'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Functional + Class</h1>
      
      <div className="card">
        <h3>Functional Component (Parent)</h3>
        <button onClick={() => setCount((count) => count + 1)}>
          Functional Count is {count}
        </button>
      </div>

      {/* Rendering the Class Component */}
      <CounterClass title="Class Component (Child)" />

      <p className="read-the-docs">
        Check out both implementation styles in the source code
      </p>
    </>
  )
}

export default App