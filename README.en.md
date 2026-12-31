# Wanderlust

[![CI](https://github.com/juan-gouveia/jg-nextjs-wanderlust-explorer/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/juan-gouveia/jg-nextjs-wanderlust-explorer/actions/workflows/ci.yml)

A website for finding and saving travel experiences in Peru, Colombia, Spain and England, from hiking routes to food tours.

**[View the demo](https://wanderlust-explorer-jg.vercel.app)** · [Leer en español](README.md)

![A tour of Wanderlust: filtering by country and city, saving a favourite and booking an experience](docs/demo.gif)

> This is a frontend practice project, and its interface is in Spanish. The 100 experiences and the user profile are fictional, and no bookings are processed.

## What you can do

- **Search** experiences by title. The search is not case-sensitive.
- **Filter** by category, country and city. The cities on offer depend on the country you choose.
- **Share a search**: filters are stored in the page address, for example `/experiences?country=España&city=Madrid`.
- **Save favourites**, which stay in the browser after you close the page.
- **View the details** of each experience, and see how many you have saved on your profile.

![Wanderlust catalogue filtered by country and city](docs/catalogo.png)

![Details of an experience on Wanderlust](docs/detalle.png)

<img src="docs/favoritos-movil.png" alt="Wanderlust favourites on a phone" width="280">

## Built with

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4, with Lucide icons.

## Running it locally

You need Node.js 20.9 or later. There are no keys to set up.

```bash
git clone https://github.com/juan-gouveia/jg-nextjs-wanderlust-explorer.git
cd jg-nextjs-wanderlust-explorer
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Tests

```bash
npm test
```

The tests use Vitest and Testing Library, and need Node.js 22.22.2 or later. GitHub Actions runs them on every pull request, along with the linter and the build.

## Project structure

| Folder | Contents |
|---|---|
| `app/` | The pages: home, `/experiences`, `/experiences/[id]`, `/favorites` and `/profile` |
| `components/` | Navigation, search bar, filters, cards and details |
| `hooks/` | `useFavorites`, which manages favourites |
| `data/` | The 100 sample experiences, the filter options and the category translations |
| `types/` | Shared TypeScript types |

## Technical decisions

- **Filters live in the URL.** They survive a page reload and a visit to an experience's details, and they can be shared as a link.
- **A single hook manages favourites.** `useFavorites` stores them in `localStorage` and keeps the catalogue, details, favourites and profile in sync, even across tabs.
- **Types rule out impossible destinations.** TypeScript only accepts valid country and city pairs, so placing Madrid in Peru would be a compile error.

## Challenges and lessons learned

- **The project worked in development, but the build failed.** The catalogue reads its filters with `useSearchParams`, and Next.js cannot know the URL when it generates the page ahead of time. I fixed it by wrapping that part in `<Suspense>`. *Lesson: run `next build` often, not just before publishing.*
- **Favourites looked empty for a moment.** The server has no access to `localStorage`, so the page said there were no favourites even when some had been saved. `useFavorites` now reports when they have been read, and a loading state is shown until then. *Lesson: being empty and not knowing yet are different states.*
- **A URL could ask for a city in another country.** Types protect the project's own data, but not what someone types in the address bar: `?country=Perú&city=Madrid` returned no results and gave no reason. The page and the filters now validate the city with the same function. *Lesson: TypeScript does not validate data that arrives at runtime.*
- **Some photos stopped existing.** Four external images started returning a 404 error. As well as replacing them, I built a component that shows a notice when a photo fails to load. *Lesson: any external resource can fail, and the interface should be ready for it.*

## Limitations

- Booking is simulated: it shows a confirmation, but nothing is processed.
- The automated tests cover favourites and city validation, not the whole interface.

## Author

Juan Gouveia · [GitHub](https://github.com/juan-gouveia)
