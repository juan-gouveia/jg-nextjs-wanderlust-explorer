# Wanderlust

Web para descubrir y guardar experiencias de viaje en Perú, Colombia, España e Inglaterra, desde rutas de senderismo hasta visitas gastronómicas.

*Travel experience finder with shareable filters and saved favourites, built with Next.js, React and TypeScript.*

**[Ver la demo](https://wanderlust-explorer-jg.vercel.app)**

![Catálogo de Wanderlust filtrado por país y ciudad](docs/catalogo.png)

> Es un proyecto de práctica de frontend. Las 100 experiencias y el perfil de usuario son ficticios, y no se procesan reservas.

## Qué se puede hacer

- **Buscar** experiencias por título, sin distinguir mayúsculas de minúsculas.
- **Filtrar** por categoría, país y ciudad. Las ciudades disponibles dependen del país elegido.
- **Compartir una búsqueda**: los filtros se guardan en la dirección de la página, por ejemplo `/experiences?country=España&city=Madrid`.
- **Guardar favoritos**, que se conservan en el navegador al cerrar la página.
- **Consultar el detalle** de cada experiencia y ver en el perfil cuántas has guardado.

![Detalle de una experiencia en Wanderlust](docs/detalle.png)

![Favoritos de Wanderlust en el móvil](docs/favoritos-movil.png)

## Tecnologías

Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS 4, con iconos de Lucide.

## Cómo ejecutarlo

Necesitas Node.js 20.9 o posterior. No hace falta configurar ninguna clave.

```bash
git clone https://github.com/juan-gouveia/jg-nextjs-wanderlust-explorer.git
cd jg-nextjs-wanderlust-explorer
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Cómo está organizado

| Carpeta | Contenido |
|---|---|
| `app/` | Las páginas: inicio, `/experiences`, `/experiences/[id]`, `/favorites` y `/profile` |
| `components/` | Navegación, buscador, filtros, tarjetas y detalle |
| `hooks/` | `useFavorites`, que gestiona los favoritos |
| `data/` | Las 100 experiencias de ejemplo, las opciones de los filtros y la traducción de las categorías |
| `types/` | Tipos de TypeScript compartidos |

## Decisiones técnicas

- **Los filtros viven en la URL.** Así se conservan al recargar la página y al volver del detalle de una experiencia, y se pueden enviar en un enlace.
- **Los favoritos se gestionan en un solo hook.** `useFavorites` los guarda en `localStorage` y mantiene sincronizados el catálogo, el detalle, los favoritos y el perfil, incluso entre pestañas.
- **Los tipos evitan destinos imposibles.** TypeScript solo admite combinaciones válidas de país y ciudad, de modo que «Madrid, Perú» daría un error al compilar.

## Limitaciones

- La reserva es simulada: muestra una confirmación, pero no se procesa nada.
- No hay pruebas automáticas.

## Autor

Juan Gouveia · [GitHub](https://github.com/juan-gouveia)
