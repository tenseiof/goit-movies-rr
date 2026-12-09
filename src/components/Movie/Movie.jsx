import { Link, useLocation } from 'react-router';

const IMG_BASE_URL = 'https://image.tmdb.org/t/p/';
const PLACEHOLDER_POSTER = 'https://placehold.co/500x750/191b23/f5f5f7?text=No+Poster';

const Movie = ({ movie }) => {
  const location = useLocation();
  const { id, title, poster_path, release_date, vote_average } = movie;
  const posterUrl = poster_path ? `${IMG_BASE_URL}w500${poster_path}` : PLACEHOLDER_POSTER;
  const releaseYear = release_date ? new Date(release_date).getFullYear() : '—';

  return (
    <li className='movie-card'>
      <Link
        className='movie-card-link'
        to={`/movies/${id}`}
        state={{ from: `${location.pathname}${location.search}` }}
      >
        <div className='movie-poster-wrap'>
          <img className='movie-poster' src={posterUrl} alt={`${title} poster`} loading='lazy' />
          {vote_average > 0 && <span className='poster-rating'>★ {vote_average.toFixed(1)}</span>}
        </div>
        <h3 className='movie-card-title' title={title}>{title}</h3>
        <span className='movie-card-year'>{releaseYear}</span>
      </Link>
    </li>
  );
};

export default Movie;
