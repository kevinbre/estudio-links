import './App.css'

function App() {
  const links = [
    {
      name: 'Instagram',
      url: 'https://instagram.com/tu_estudio_abogados',
      icon: '📸',
      description: 'Síguenos en Instagram'
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/5491112345678',
      icon: '💬',
      description: 'Escríbenos por WhatsApp'
    },
    {
      name: 'Sitio Web',
      url: 'https://tu-sitio-web.com',
      icon: '🌐',
      description: 'Visita nuestro sitio web'
    },
    {
      name: 'Email',
      url: 'mailto:contacto@estudio.com',
      icon: '✉️',
      description: 'Envíanos un email'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/company/tu-estudio',
      icon: '💼',
      description: 'Conéctate con nosotros'
    }
  ]

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div className="logo">⚖️</div>
          <h1 className="title">Estudio Jurídico</h1>
          <p className="subtitle">Asesoramiento Legal Profesional</p>
        </header>

        <div className="links-container">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              className="link-card"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-icon">{link.icon}</span>
              <div className="link-content">
                <h3 className="link-name">{link.name}</h3>
                <p className="link-description">{link.description}</p>
              </div>
              <span className="link-arrow">→</span>
            </a>
          ))}
        </div>

        <footer className="footer">
          <p>© 2024 Estudio Jurídico - Todos los derechos reservados</p>
        </footer>
      </div>
    </div>
  )
}

export default App
