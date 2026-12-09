# GoIT Movies

A movie discovery application built with React and The Movie Database (TMDB) API.

**[Live Demo](https://tenseiof.github.io/goit-movies-rr/)**

## Features

- Browse trending movies.
- Search movies by title.
- View detailed movie information.
- Explore movie cast.
- Read movie reviews.
- Client-side routing with React Router.
- Responsive layout.

## Technologies

- React
- React Router
- JavaScript
- Axios
- Vite
- CSS
- TMDB API

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/tenseiof/goit-movies-rr.git
cd goit-movies-rr
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_TMDB_TOKEN=your_tmdb_read_access_token
```

You can obtain your API credentials from [TMDB](https://www.themoviedb.org/settings/api).

### 4. Start the development server

```bash
npm run dev
```

## Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## Deployment

The project is deployed to GitHub Pages using GitHub Actions.

The deployment workflow builds the application and publishes the `dist` directory.

The `VITE_TMDB_TOKEN` environment variable must be configured in GitHub repository Actions secrets.

## API

Movie data is provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).

This product uses the TMDB API but is not endorsed or certified by TMDB.
