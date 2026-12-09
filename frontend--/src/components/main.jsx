
import aries from '../data/aries'
import tauro from '../data/tauro'
import geminis from '../data/geminis'
import cancer from '../data/cancer'
import leo from '../data/leo'
import virgo from '../data/virgo'
import libra from '../data/libra'
import escorpio from '../data/escorpio'
import sagitario from '../data/sagitario'
import capricornio from '../data/capricornio'
import acuario from '../data/acuario'
import piscis from '../data/piscis'

const signos = [
  aries,
  tauro,
  geminis,
  cancer,
  leo,
  virgo,
  libra,
  escorpio,
  sagitario,
  capricornio,
  acuario,
  piscis
]

function crearId(nombre) {
  return nombre
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

function Main() {
  return (
    <main className="main-content" id="signos">

      <section className="zodiac-section">
        <div className="section-heading">
          <span>LOS DOCE SIGNOS</span>
          <h2>Explora el Zodiaco</h2>
          <p>
            Conoce las características, personalidades y misterios
            de cada signo del universo zodiacal.
          </p>
        </div>

        <div className="zodiac-grid">
          {signos.map((signo) => (
            <a
              href={`#${crearId(signo.nombre)}`}
              className="zodiac-card"
              key={signo.nombre}
            >
              <span className="zodiac-symbol">
                {signo.simbolo}
              </span>

              <h3>{signo.nombre}</h3>

              <p>{signo.fechas}</p>

              <span className="card-link">
                DESCUBRIR ✦
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="sign-details">

        {signos.map((signo) => (
          <article
            className="sign-card"
            id={crearId(signo.nombre)}
            key={signo.nombre}
          >

            <div className="sign-header">

              <img
                src={signo.imagen}
                alt={`Imagen del signo ${signo.nombre}`}
              />

              <div className="sign-summary">
                <span className="sign-label">
                  SIGNO ZODIACAL
                </span>

                <h2>
                  {signo.simbolo} {signo.nombre}
                </h2>

                <p><strong>Fechas:</strong> {signo.fechas}</p>
                <p><strong>Elemento:</strong> {signo.elemento}</p>
                <p><strong>Planeta:</strong> {signo.planeta}</p>
                <p><strong>Modalidad:</strong> {signo.modalidad}</p>
              </div>

            </div>

            <section className="info-panel personality-panel">
  <span className="panel-number">01 / PERSONALIDAD</span>
  <h3>La esencia de {signo.nombre}</h3>
  <p>{signo.personalidad}</p>
</section>

<div className="information-columns">

  <section className="info-panel">
    <span className="panel-icon">✦</span>
    <h3>Virtudes</h3>
    <ul>
      {signo.virtudes.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </section>

  <section className="info-panel">
    <span className="panel-icon">◈</span>
    <h3>Debilidades</h3>
    <ul>
      {signo.debilidades.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </section>

</div>

<div className="life-grid">

  <section className="info-panel">
    <span className="panel-icon">♡</span>
    <h3>En el amor</h3>
    <p>{signo.amor}</p>
  </section>

  <section className="info-panel">
    <span className="panel-icon">✧</span>
    <h3>En la amistad</h3>
    <p>{signo.amistad}</p>
  </section>

  <section className="info-panel">
    <span className="panel-icon">⌘</span>
    <h3>Trabajo y estudios</h3>
    <p>{signo.trabajo}</p>
  </section>

</div>

<section className="info-panel curiosity-panel">
  <span className="panel-number">02 / DESCUBRIMIENTOS</span>
  <h3>Curiosidades de {signo.nombre}</h3>

  <ul className="curiosity-list">
    {signo.curiosidades.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
</section>

<section className="info-panel compatibility-panel">
  <span className="panel-number">03 / CONEXIONES</span>
  <h3>Compatibilidad zodiacal</h3>
  <p>Descubre qué signos comparten una conexión especial.</p>

  <div className="compatibility-links">
    {signo.compatibilidad.map((item) => (
      <a href={item.enlace} key={item.nombre}>
        ✦ {item.nombre}
      </a>
    ))}
  </div>
</section>

            <a className="back-link" href="#signos">
              ↑ Volver a los signos
            </a>

          </article>
        ))}

      </section>

    </main>
  )
}

export default Main
