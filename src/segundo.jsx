import React from 'react'

const Segundo = () => {
  const saludo = "Hola Mundo TEC"

  function mostrarSaludo() {
    return "Saludando desde function"
  }

  return (
    <div>
      <div>segundo</div>
      {saludo}
      {mostrarSaludo()}
    </div>
  )
}

export default Segundo