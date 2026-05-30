import { useState } from 'react'
import './App.css'
import Name from './components/name.jsx'

function App() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')

  return (
    <div id="root">
      <main id="center">
        
        {/* Main Interface Card Container */}
        <div className="app-card">
          
          {/* Counter Segment */}
          <div className="card-segment">
            <span className="segment-label">Counter Dashboard</span>
            <h1 className="counter-display">{count}</h1>
            <div className="button-group">
              <button className="btn-primary" onClick={() => setCount(count + 1)}>Increment</button>
              <button className="btn-secondary" onClick={() => setCount(count - 1)}>Decrement</button>
              <button className="btn-secondary" onClick={() => setCount(0)}>Reset</button>
            </div>
          </div>

          <hr className="card-divider" />

          {/* Interactive Input Segment */}
          <div className="card-segment">
            <label htmlFor="text-input" className="segment-label">Live Text Mirror</label>
            <input 
              id="text-input"
              type="text" 
              placeholder="Type something here..." 
              className="input-field"
              onChange={(e) => setText(e.target.value)}  
              value={text}
            />
            {text ? (
              <p className="result-text">
                Result: <span>{text}</span>
              </p>
            ) : (
              <p className="result-text empty">Waiting for input...</p>
            )}
          </div>

        </div>

        {/* Custom component layer */}
        <Name />
        
      </main>
      
      <div id="spacer"></div>
    </div>
  )
}

export default App