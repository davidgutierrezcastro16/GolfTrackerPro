
import './App.css'
import { useState, useEffect } from 'react'

function App() {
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
  const [seccion, setSeccion] = useState('Inicio')

  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token || !logueado) return

    fetch('http://localhost:8080/api/jugadores', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(respuesta => {
        if (!respuesta.ok) {
          throw new Error('Error al cargar jugadores')
        }
        return respuesta.json()
      })
      .then(datos => {
  console.log('Jugadores recibidos del backend:', datos)
  setJugadores(datos)
})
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
        throw new Error('Correo o contraseña incorrectos')
      }

      const token = await respuesta.text()

      localStorage.setItem('token', token)
      setLogueado(true)
    } catch (error) {
      alert(error.message)
    }
  }

  const guardarJugador = async (e) => {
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
          jugador.id === jugadorEditando.id
            ? jugadorGuardado
            : jugador
        ))
      } else {
        setJugadores([...jugadores, jugadorGuardado])
      }

      limpiarFormulario()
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

  const limpiarFormulario = () => {
    setNombre('')
    setEmailJugador('')
    setHandicap('')
    setJugadorEditando(null)
  }

  const eliminarJugador = async (id) => {
    const confirmar = window.confirm(
      '¿Seguro que quieres eliminar este jugador?'
    )

    if (!confirmar) return

    const token = localStorage.getItem('token')

    try {
      const respuesta = await fetch(
        `http://localhost:8080/api/jugadores/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      if (!respuesta.ok) {
        throw new Error('No se pudo eliminar el jugador')
      }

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

  const handicapMedio = jugadores.length > 0
    ? (
        jugadores.reduce(
          (total, jugador) => total + Number(jugador.handicap || 0),
          0
        ) / jugadores.length
      ).toFixed(1)
    : '0.0'

  const menu = [
    { nombre: 'Inicio', icono: '🏠' },
    { nombre: 'Jugadores', icono: '🏌️' },
    { nombre: 'Estadísticas', icono: '📊' },
    { nombre: 'Profesores', icono: '👨‍🏫' },
    { nombre: 'Clubes', icono: '⛳' },
    { nombre: 'Mi perfil', icono: '👤' }
  ]

  if (!logueado) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="login-logo">⛳</div>
          <h1>GolfTrackerPro</h1>
          <p>Tu golf, tus resultados y tu progreso.</p>

          <h2>¡Bienvenido!</h2>
          <p>Introduce tus datos para acceder.</p>

          <form onSubmit={iniciarSesion}>
            <label htmlFor="login-email">Correo electrónico</label>
            <input
              id="login-email"
              type="email"
              placeholder="ejemplo@correo.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            <label htmlFor="login-password">Contraseña</label>
            <input
              id="login-password"
              type="password"
              placeholder="Tu contraseña"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />

            <button type="submit">Iniciar sesión</button>
          </form>

          <p className="login-footer">
            Una plataforma de golf sencilla para todos.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">⛳</span>
          <span>GolfTrackerPro</span>
        </div>

        <p className="menu-label">MENÚ PRINCIPAL</p>

        <nav className="sidebar-menu">
          {menu.map(item => (
            <button
              key={item.nombre}
              className={seccion === item.nombre ? 'menu-item active' : 'menu-item'}
              onClick={() => setSeccion(item.nombre)}
            >
              <span>{item.icono}</span>
              {item.nombre}
            </button>
          ))}
        </nav>

        <button className="logout-button" onClick={cerrarSesion}>
          ↪ Cerrar sesión
        </button>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="topbar-subtitle">GESTIÓN DE GOLF</span>
            <h1>{seccion}</h1>
          </div>
          <div className="user-avatar">D</div>
        </header>

        {seccion === 'Inicio' && (
          <section>
            <div className="welcome-section">
              <div>
                <h2>¡Bienvenido a GolfTrackerPro!</h2>
                <p>Gestiona tus jugadores y consulta su evolución.</p>
              </div>
              <span className="welcome-icon">🏌️</span>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-icon">👥</span>
                <p>Total de jugadores</p>
                <strong>{jugadores.length}</strong>
              </div>

              <div className="stat-card">
                <span className="stat-icon">🏌️</span>
                <p>Hándicap medio</p>
                <strong>{handicapMedio}</strong>
              </div>

              <div className="stat-card">
                <span className="stat-icon">📈</span>
                <p>Plataforma</p>
                <strong>Activa</strong>
              </div>
            </div>

            <div className="content-card">
              <div className="section-heading">
                <div>
                  <h2>Jugadores recientes</h2>
                  <p>Consulta los jugadores registrados.</p>
                </div>

                <button onClick={() => setSeccion('Jugadores')}>
                  Ver todos
                </button>
              </div>

              {jugadores.length === 0 ? (
                <p>Aún no hay jugadores registrados.</p>
              ) : (
                <div className="players-list">
                  {jugadores.slice(0, 5).map(jugador => (
                    <div className="player-row" key={jugador.id}>
                      <div className="player-avatar">🏌️</div>
                      <div className="player-info">
                        <strong>{jugador.nombre}</strong>
                        <span>{jugador.email}</span>
                      </div>
                      <span className="handicap-badge">
                        Hándicap: {jugador.handicap}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {seccion === 'Jugadores' && (
          <section>
            <div className="welcome-section">
              <div>
                <h2>Gestión de jugadores</h2>
                <p>Añade, consulta y modifica los jugadores.</p>
              </div>
              <span className="welcome-icon">🏌️</span>
            </div>

            <div className="content-card">
              <h2>{jugadorEditando ? 'Editar jugador' : 'Añadir jugador'}</h2>

              <form className="player-form" onSubmit={guardarJugador}>
                <label htmlFor="player-name">Nombre</label>
                <input
                  id="player-name"
                  type="text"
                  placeholder="Nombre del jugador"
                  value={nombre}
                  onChange={e => setNombre(e.target.value)}
                  required
                />

                <label htmlFor="player-email">Correo electrónico</label>
                <input
                  id="player-email"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={emailJugador}
                  onChange={e => setEmailJugador(e.target.value)}
                  required
                />

                <label htmlFor="player-handicap">Hándicap</label>
                <input
                  id="player-handicap"
                  type="number"
                  placeholder="Ej. 17.5"
                  min="0"
                  max="54"
                  step="0.1"
                  value={handicap}
                  onChange={e => setHandicap(e.target.value)}
                  required
                />

                <div className="form-actions">
                  <button type="submit">
                    {jugadorEditando ? 'Guardar cambios' : 'Añadir jugador'}
                  </button>

                  {jugadorEditando && (
                    <button
                      type="button"
                      className="secondary-button"
                      onClick={limpiarFormulario}
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="content-card">
              <h2>Lista de jugadores ({jugadores.length})</h2>

              {jugadores.length === 0 ? (
                <p>No hay jugadores registrados.</p>
              ) : (
                <div className="players-list">
                  {jugadores.map(jugador => (
                    <div className="player-row" key={jugador.id}>
                      <div className="player-avatar">🏌️</div>

                      <div className="player-info">
                        <strong>{jugador.nombre}</strong>
                        <span>{jugador.email}</span>
                        <span>Hándicap: {jugador.handicap}</span>
                      </div>

                      <div className="player-actions">
                        <button
                          className="secondary-button"
                          onClick={() => editarJugador(jugador)}
                        >
                          Editar
                        </button>

                        <button
                          className="danger-button"
                          onClick={() => eliminarJugador(jugador.id)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {seccion === 'Estadísticas' && (
          <section className="content-card">
            <h2>Estadísticas generales</h2>
            <p>Resumen de los jugadores registrados en la plataforma.</p>

            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-icon">👥</span>
                <p>Total de jugadores</p>
                <strong>{jugadores.length}</strong>
              </div>

              <div className="stat-card">
                <span className="stat-icon">🏌️</span>
                <p>Hándicap medio</p>
                <strong>{handicapMedio}</strong>
              </div>
            </div>
          </section>
        )}

        {['Profesores', 'Clubes', 'Mi perfil'].includes(seccion) && (
          <section className="content-card coming-soon">
            <span>🚧</span>
            <h2>{seccion}</h2>
            <p>Estamos preparando este apartado.</p>
            <p>Próximamente estará disponible en GolfTrackerPro.</p>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
