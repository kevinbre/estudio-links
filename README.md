# Links Abogados

Aplicación web tipo "link in bio" para estudio jurídico, con enlaces a redes sociales y medios de contacto.

## Características

- Diseño moderno y profesional
- Animaciones suaves
- Responsive (adaptable a móviles)
- Enlaces a Instagram, WhatsApp, Sitio Web, Email y LinkedIn
- Fácil de personalizar

## Instalación

```bash
pnpm install
```

## Desarrollo

```bash
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`

## Compilar para producción

```bash
pnpm build
```

## Personalización

Para personalizar los enlaces, edita el archivo `src/App.jsx`:

1. Actualiza las URLs en el array `links`
2. Cambia los textos del título y subtítulo
3. Modifica los colores en `src/App.css` si lo deseas

### Ejemplo de configuración de enlaces:

```javascript
const links = [
  {
    name: 'Instagram',
    url: 'https://instagram.com/tu_usuario',
    icon: '📸',
    description: 'Síguenos en Instagram'
  },
  // ... más enlaces
]
```

## Despliegue

Esta aplicación puede desplegarse en cualquier servicio de hosting estático como:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

Simplemente ejecuta `pnpm build` y sube la carpeta `dist` generada.
