
import './App.css'
import { useState, useEffect } from 'react'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mostrarPassword, setMostrarPassword] = useState(false)
  const [jugadores, setJugadores] = useState([])
  const [jugadorEditando, setJugadorEditando] = useState(null)
  const [nombre, setNombre] = useState('')
  const [emailJugador, setEmailJugador] = useState('')
  const [handicap, setHandicap] = useState('')
  const [logueado, setLogueado] = useState(
    !!localStorage.getItem('token')
  )

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token || !logueado) return

    fetch('http://localhost:8080/api/jugadores', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(respuesta => {
        if (!respuesta.ok) throw new Error('No se pudieron cargar los jugadores')
        return respuesta.json()
      })
      .then(datos => setJugadores(datos))
      .catch(error => console.error(error))
  }, [logueado])

  const iniciarSesion = async (e) => {
    e.preventDefault()

    try {
      const respuesta = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      if (!respuesta.ok) {
        throw new Error('Correo electrónico o contraseña incorrectos')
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

      const respuesta = await fetch(url, {
        method: jugadorEditando ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          nombre,
          email: emailJugador,
          handicap: Number(handicap)
        })
      })

      if (!respuesta.ok) {
        throw new Error('No se pudo guardar el jugador')
      }

      const jugadorGuardado = await respuesta.json()

      if (jugadorEditando) {
        setJugadores(jugadores.map(jugador =>
          jugador.id === jugadorEditando.id ? jugadorGuardado : jugador
        ))
      } else {
        setJugadores([...jugadores, jugadorGuardado])
      }

      setNombre('')
      setEmailJugador('')
      setHandicap('')
      setJugadorEditando(null)

      alert('Jugador guardado correctamente')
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
    if (!window.confirm('¿Seguro que quieres eliminar este jugador?')) return

    const token = localStorage.getItem('token')

    try {
      const respuesta = await fetch(`http://localhost:8080/api/jugadores/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      if (!respuesta.ok) throw new Error('No se pudo eliminar el jugador')

      setJugadores(jugadores.filter(jugador => jugador.id !== id))
      alert('Jugador eliminado correctamente')
    } catch (error) {
      alert(error.message)
    }
  }

  const cerrarSesion = () => {
    localStorage.removeItem('token')
    setLogueado(false)
    setJugadores([])
  }

  if (logueado) {
    return (
      <div className="app">
        <div className="card">
          <div className="logo">⛳</div>
          <h1>GolfTrackerPro</h1>
          <p>Bienvenido a tu espacio de gestión de golf.</p>

          <h2>Mis jugadores</h2>

          <h2>{jugadorEditando ? 'Editar jugador' : 'Añadir jugador'}</h2>

          <form onSubmit={añadirJugador}>
            <input
              type="text"
              placeholder="Nombre del jugador"
              value={nombre}
              onChange={e => setNombre(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Correo electrónico"
              value={emailJugador}
              onChange={e => setEmailJugador(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Hándicap"
              value={handicap}
              onChange={e => setHandicap(e.target.value)}
              min="0"
              max="54"
              step="0.1"
              required
            />

            <button type="submit">
              {jugadorEditando ? 'Guardar cambios' : 'Añadir jugador'}
            </button>

            {jugadorEditando && (
              <button type="button" onClick={cancelarEdicion}>
                Cancelar edición
              </button>
            )}
          </form>

          <div className="players">
            {jugadores.map(jugador => (
              <div className="player-card" key={jugador.id}>
                <h3>⛳ {jugador.nombre}</h3>
                <p>📧 {jugador.email}</p>
                <p>🏌️ Hándicap: {jugador.handicap}</p>

                <button onClick={() => editarJugador(jugador)}>
                  Editar
                </button>

                <button onClick={() => eliminarJugador(jugador.id)}>
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <button onClick={cerrarSesion}>Cerrar sesión</button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="card">
        <div className="logo">⛳</div>

        <h1>GolfTrackerPro</h1>

        <p>Tu golf, tus resultados y tu progreso en un solo lugar.</p>

        <h2>¡Bienvenido!</h2>
        <p>Introduce tus datos para acceder a tu cuenta.</p>

        <form onSubmit={iniciarSesion}>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <input
            type={mostrarPassword ? 'text' : 'password'}
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button
            type="button"
            onClick={() => setMostrarPassword(!mostrarPassword)}
          >
            {mostrarPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          </button>

          <button type="submit">Iniciar sesión</button>
        </form>

        <p>Una plataforma de golf sencilla para todos.</p>
      </div>
    </div>
  )
}

export default App
