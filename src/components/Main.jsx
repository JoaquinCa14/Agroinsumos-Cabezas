import { useState } from "react"

export function Main({ items, children }) {

  const [mensaje, setMensaje] = useState('Cargando...')


  return (
    <main>
      <h1>Main</h1>
      {children}
      {items.map((item, indice) => {
        return <div key={indice}>{item}</div>
      })}
    </main>
  )
}