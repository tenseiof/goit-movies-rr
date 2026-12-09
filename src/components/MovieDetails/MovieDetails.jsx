import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useParams } from 'react-router';
import axios from 'axios';
import { getMovieById } from '../../services/movieService';

const IMG_BASE_URL = 'https://image.tmdb.org/t/p/';
const PLACEHOLDER_POSTER = 'https://placehold.co/500x750/191b23/f5f5f7?text=No+Poster';

const MovieDetails = () => {
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const controllerRef = useRef(null);
  const { movieId } = useParams();
  const location = useLocation();
  const backLink = location.state?.from ?? '/';

  useEffect(() => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const fetchMovie = async () => {
      setIsLoading(true);
      setError(null);
      setMovie(null);
      try {
        const data = await getMovieById(movieId, { signal: controller.signal });
        setMovie(data);
      } catch (error) {
        const isCanceled = axios.isCancel(error) || axios.isCancel(error?.cause);
        if (!isCanceled) { console.error(error); setError(error); }
      } finally {
        if (controllerRef.current === controller) setIsLoading(false);
      }
    };
    fetchMovie();
    return () => controller.abort();
  }, [movieId]);

  if (isLoading) return <main className='page-shell'><div className='state-message'><span className='spinner' /><p>Loading movie details...</p></div></main>;
  if (error || !movie) return <main className='page-shell'><div className='state-message'><h2>Movie unavailable</h2><p>We couldn't load this movie. Please try again later.</p><Link className='secondary-link' to={backLink}>← Go back</Link></div></main>;

  const { title, release_date, vote_average, overview, poster_path, backdrop_path, genres = [], runtime } = movie;
  const releaseYear = release_date ? new Date(release_date).getFullYear() : 'N/A';
  const userScore = vote_average != null ? `${Math.round(vote_average * 10)}%` : 'NR';
  const posterUrl = poster_path ? `${IMG_BASE_URL}w500${poster_path}` : PLACEHOLDER_POSTER;
  const backdropUrl = backdrop_path ? `${IMG_BASE_URL}w1280${backdrop_path}` : null;

  return (
    <main className='page-shell'>
      <Link className='back-link' to={backLink}>← Back to results</Link>
      <section className='detail-hero'>
        {backdropUrl && <img className='detail-backdrop' src={backdropUrl} alt='' />}
        <article className='detail-content'>
          <img className='detail-poster' src={posterUrl} alt={`${title} poster`} />
          <div>
            <span className='eyebrow'>Movie details</span>
            <h1 className='detail-title'>{title} <span>({releaseYear})</span></h1>
            <div className='detail-meta'>
              <span className='rating'>★ {userScore}</span>
              {runtime > 0 && <><span className='meta-dot' /><span>{runtime} min</span></>}
              {release_date && <><span className='meta-dot' /><span>{release_date}</span></>}
            </div>
            <h2 className='detail-label'>Overview</h2>
            <p className='detail-overview'>{overview || 'No overview available for this movie.'}</p>
            {genres.length > 0 && <><h2 className='detail-label'>Genres</h2><ul className='genre-list'>{genres.map(({ id, name }) => <li key={id}>{name}</li>)}</ul></>}
          </div>
        </article>
      </section>

      <section className='additional-section'>
        <h2 className='additional-title'>Explore more</h2>
        <nav className='detail-tabs' aria-label='Movie information'>
          <NavLink end to={`/movies/${movieId}`} state={location.state} className={({ isActive }) => isActive ? 'detail-tab active' : 'detail-tab'}>Overview</NavLink>
          <NavLink to='cast' state={location.state} className={({ isActive }) => isActive ? 'detail-tab active' : 'detail-tab'}>Cast & Crew</NavLink>
          <NavLink to='reviews' state={location.state} className={({ isActive }) => isActive ? 'detail-tab active' : 'detail-tab'}>Reviews</NavLink>
        </nav>
        <Outlet />
      </section>
    </main>
  );
};

export default MovieDetails;
