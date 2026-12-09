
function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <a href="#inicio" className="logo">
          <span className="logo-symbol">✦</span>
          COSMOS ZODIACAL
        </a>

        <nav className="navigation">
          <a href="#inicio">Inicio</a>
          <a href="#signos">Los signos</a>
          <a href="#nosotros">Nosotros</a>
        </nav>
      </div>

      <div className="hero-section" id="inicio">
        <span className="hero-subtitle">UN VIAJE POR EL UNIVERSO</span>

        <h1>
          DESCUBRE TU
          <span> UNIVERSO</span>
        </h1>

        <p>
          Explora los doce signos del zodiaco, conoce sus características,
          su origen y los misterios que los rodean.
        </p>

        <a href="#signos" className="hero-button">
          EXPLORAR SIGNOS ✦
        </a>
      </div>
    </header>
  )
}

export default Header
