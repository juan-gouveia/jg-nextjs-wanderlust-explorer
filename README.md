# Wanderlust

[![CI](https://github.com/juan-gouveia/jg-nextjs-wanderlust-explorer/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/juan-gouveia/jg-nextjs-wanderlust-explorer/actions/workflows/ci.yml)

Web para descubrir y guardar experiencias de viaje en Perú, Colombia, España e Inglaterra, desde rutas de senderismo hasta visitas gastronómicas.

*Travel experience finder with shareable filters and saved favourites, built with Next.js, React and TypeScript.*

**[Ver la demo](https://wanderlust-explorer-jg.vercel.app)**

![Recorrido por Wanderlust: filtrar por país y ciudad, guardar un favorito y reservar una experiencia](docs/demo.gif)

> Es un proyecto de práctica de frontend. Las 100 experiencias y el perfil de usuario son ficticios, y no se procesan reservas.

## Qué se puede hacer

- **Buscar** experiencias por título, sin distinguir mayúsculas de minúsculas.
- **Filtrar** por categoría, país y ciudad. Las ciudades disponibles dependen del país elegido.
- **Compartir una búsqueda**: los filtros se guardan en la dirección de la página, por ejemplo `/experiences?country=España&city=Madrid`.
- **Guardar favoritos**, que se conservan en el navegador al cerrar la página.
- **Consultar el detalle** de cada experiencia y ver en el perfil cuántas has guardado.

![Catálogo de Wanderlust filtrado por país y ciudad](docs/catalogo.png)

![Detalle de una experiencia en Wanderlust](docs/detalle.png)

<img src="docs/favoritos-movil.png" alt="Favoritos de Wanderlust en el móvil" width="280">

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

### Pruebas

```bash
npm test
```

Usan Vitest y Testing Library, y necesitan Node.js 22.22.2 o posterior. GitHub Actions las ejecuta, junto con el lint y el build, en cada pull request.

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

## Retos y aprendizajes

- **El proyecto funcionaba en desarrollo, pero el build fallaba.** El catálogo lee los filtros con `useSearchParams`, y Next.js no puede conocer la URL cuando genera la página por adelantado. Lo resolví envolviendo esa parte en `<Suspense>`. *Aprendizaje: ejecutar `next build` a menudo, no solo antes de publicar.*
- **Los favoritos aparecían vacíos durante un instante.** El servidor no tiene acceso a `localStorage`, así que la página mostraba «Aún no tienes experiencias favoritas» aunque hubiera guardadas. `useFavorites` indica ahora cuándo se han podido leer y, hasta entonces, se muestra un estado de carga. *Aprendizaje: «vacío» y «todavía no lo sé» son estados distintos.*
- **Una URL podía pedir una ciudad de otro país.** Los tipos protegen los datos del proyecto, pero no lo que alguien escribe en la dirección: `?country=Perú&city=Madrid` no daba resultados ni explicaba por qué. Ahora la página y los filtros validan la ciudad con la misma función. *Aprendizaje: TypeScript no valida los datos que llegan en ejecución.*
- **Algunas fotos dejaron de existir.** Cuatro imágenes externas empezaron a devolver un error 404. Además de sustituirlas, creé un componente que muestra un aviso cuando una foto no carga. *Aprendizaje: todo recurso externo puede fallar, y la interfaz debe contar con ello.*

## Limitaciones

- La reserva es simulada: muestra una confirmación, pero no se procesa nada.
- Las pruebas automáticas cubren los favoritos y la validación de la ciudad, no la interfaz completa.

## Autor

Juan Gouveia · [GitHub](https://github.com/juan-gouveia)
