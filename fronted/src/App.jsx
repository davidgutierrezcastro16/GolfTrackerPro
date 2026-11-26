import './App.css'
import { useState, useEffect } from 'react'
function App() {
  useEffect(() => {
  const token = localStorage.getItem('token')

  if (!token) {
    return
  }

  fetch('http://localhost:8080/api/jugadores', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
    .then(respuesta => respuesta.json())
    .then(datos => {
      setJugadores(datos)
    })
    .catch(error => {
      console.error('Error al cargar jugadores:', error)
    })
}, [])

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [jugadores, setJugadores] = useState([])
  const [jugadorEditando, setJugadorEditando] = useState(null)
  const [nombre, setNombre] = useState('')
  const [emailJugador, setEmailJugador] = useState('')
  const [handicap, setHandicap] = useState('')
  const [logueado, setLogueado] = useState(
    !!localStorage.getItem('token')
  )

  const iniciarSesion = async (e) => {
    e.preventDefault()

    try {
      const respuesta = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      })

      if (!respuesta.ok) {
        throw new Error('Credenciales incorrectas')
      }

      const token = await respuesta.text()

      localStorage.setItem('token', token)

      setLogueado(true)

    } catch (error) {
      alert(error.message)
    }
  }

  const añadirJugador = async (e) => {
  e.preventDefault()

  const token = localStorage.getItem('token')

  try {
    const url = jugadorEditando
      ? `http://localhost:8080/api/jugadores/${jugadorEditando.id}`
      : 'http://localhost:8080/api/jugadores'

    const metodo = jugadorEditando ? 'PUT' : 'POST'

    const respuesta = await fetch(url, {
      method: metodo,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        nombre: nombre,
        email: emailJugador,
        handicap: Number(handicap)
      })
    })

    if (!respuesta.ok) {
      throw new Error(
        jugadorEditando
          ? 'No se pudo actualizar el jugador'
          : 'No se pudo añadir el jugador'
      )
    }

    const jugadorGuardado = await respuesta.json()

    if (jugadorEditando) {
      setJugadores(
        jugadores.map((jugador) =>
          jugador.id === jugadorEditando.id
            ? jugadorGuardado
            : jugador
        )
      )

      alert('Jugador actualizado correctamente')
    } else {
      setJugadores([...jugadores, jugadorGuardado])
      alert('Jugador añadido correctamente')
    }

    setNombre('')
    setEmailJugador('')
    setHandicap('')
    setJugadorEditando(null)

  } catch (error) {
    alert(error.message)
  }
}

const editarJugador = (jugador) => {
  setNombre(jugador.nombre)
  setEmailJugador(jugador.email)
  setHandicap(jugador.handicap)
  setJugadorEditando(jugador)
}

const cancelarEdicion = () => {
  setNombre('')
  setEmailJugador('')
  setHandicap('')
  setJugadorEditando(null)
}

const eliminarJugador = async (id) => {
  const token = localStorage.getItem('token')

  try {
    const respuesta = await fetch(`http://localhost:8080/api/jugadores/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    if (!respuesta.ok) {
      throw new Error('No se pudo eliminar el jugador')
    }

    setJugadores(
      jugadores.filter((jugador) => jugador.id !== id)
    )

    alert('Jugador eliminado correctamente')
  } catch (error) {
    alert(error.message)
  }
}

  const cerrarSesion = () => {
    localStorage.removeItem('token')
    setLogueado(false)
  }

  if (logueado) {
    return (
      <div className="app">
        <div className="card">

          <div className="logo">
            ⛳
          </div>

          <h1>GolfTrackerPro</h1>

          <p>
            ¡Bienvenido!
          </p>

          <p>
            Has iniciado sesión correctamente.
          </p>

          <h2>Mis jugadores</h2>

          <h2>
  {jugadorEditando ? 'Editar jugador' : 'Añadir jugador'}
</h2>

    <form onSubmit={añadirJugador}>
          <input
           type="text"
           placeholder="Nombre"
           value={nombre}
           onChange={(e) => setNombre(e.target.value)}
           />

    <input
    type="email"
    placeholder="Correo electrónico"
    value={emailJugador}
    onChange={(e) => setEmailJugador(e.target.value)}
  />

  <input
    type="number"
    placeholder="Hándicap"
    value={handicap}
    onChange={(e) => setHandicap(e.target.value)}
  />

  <button type="submit">
  {jugadorEditando ? 'Actualizar jugador' : 'Añadir jugador'}
</button>

{jugadorEditando && (
  <button type="button" onClick={cancelarEdicion}>
    Cancelar
  </button>
)}

</form>

          <div className="players">
  {jugadores.map((jugador) => (
    <div className="player-card" key={jugador.id}>
      <h3>⛳ {jugador.nombre}</h3>
      <p>📧 {jugador.email}</p>
      <p>🏌️ Hándicap: {jugador.handicap}</p>

      <button onClick={() => editarJugador(jugador)}>
  ✏️ Editar
</button>

      <button onClick={() => eliminarJugador(jugador.id)}>
  🗑️ Eliminar
</button>
    </div>
  ))}
</div>

          <button onClick={cerrarSesion}>
            Cerrar sesión
          </button>

        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="card">

        <div className="logo">
          ⛳
        </div>

        <h1>GolfTrackerPro</h1>

        <p>
          Inicia sesión para gestionar tus jugadores.
        </p>

        <form onSubmit={iniciarSesion}>

          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Iniciar sesión
          </button>

        </form>

      </div>
    </div>
  )
}

export default App