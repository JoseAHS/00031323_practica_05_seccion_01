import { useState } from 'react'
import './App.css'

// Componente MyButton que usa props
function MyButton({ text, onClick }) {
  return (
    <button onClick={onClick}>
      {text}
    </button>
  )
}

export default function App() {
  const [count, setCount] = useState(0)

  // funcion increment pedida por la guia
  function increment() {
    setCount(count + 1)
  }

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, -apple-system, Arial' }}>
      <h1>Ejercicio 5 - Guia 5</h1>

      <p>Contador: <strong>{count}</strong></p>

      {/* Usamos props: text y onClick */}
      <MyButton text="Incrementar" onClick={increment} />
    </div>
  )
}
