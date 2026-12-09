import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Movie from '../components/Movie/Movie';
import { getTrendingMovies } from '../services/movieService';

const IMG_BASE_URL = 'https://image.tmdb.org/t/p/';

const HomePage = () => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchMovies = async () => {
      try {
        const data = await getTrendingMovies({ signal: controller.signal });
        setMovies(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
          setError(error);
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };
    fetchMovies();
    return () => controller.abort();
  }, []);

  const featuredMovie = movies[0];
  const backdropUrl = featuredMovie?.backdrop_path
    ? `${IMG_BASE_URL}w1280${featuredMovie.backdrop_path}`
    : null;

  return (
    <main className='page-shell'>
      {isLoading ? (
        <div className='state-message'><span className='spinner' /><p>Finding something worth watching...</p></div>
      ) : error ? (
        <div className='state-message'><h2>Unable to load movies</h2><p>Please check your connection and try again.</p></div>
      ) : movies.length > 0 ? (
        <>
          <section className='hero' aria-label='Featured movie'>
            {backdropUrl && <img className='hero-backdrop' src={backdropUrl} alt='' />}
            <div className='hero-content'>
              <span className='eyebrow'>Trending today · Featured</span>
              <h1 className='hero-title'>{featuredMovie.title}</h1>
              <div className='hero-meta'>
                {featuredMovie.release_date && <span>{new Date(featuredMovie.release_date).getFullYear()}</span>}
                <span className='meta-dot' />
                <span className='rating'>★ {featuredMovie.vote_average?.toFixed(1) ?? 'NR'}</span>
                <span className='meta-dot' />
                <span>Popular right now</span>
              </div>
              <p className='hero-description'>{featuredMovie.overview || 'Discover the movie everyone is talking about.'}</p>
              <Link className='primary-link' to={`/movies/${featuredMovie.id}`} state={{ from: '/' }}>Explore movie <span aria-hidden='true'>↗</span></Link>
            </div>
          </section>

          <section className='trending-section'>
            <div className='section-heading'>
              <div><span className='eyebrow'>What to watch</span><h2>Trending movies</h2></div>
              <Link className='secondary-link' to='/movies'>Discover more ↗</Link>
            </div>
            <ul className='movie-grid'>
              {movies.slice(1).map(movie => <Movie key={movie.id} movie={movie} />)}
            </ul>
          </section>
        </>
      ) : (
        <div className='state-message'><h2>No movies available</h2><p>There is nothing to show right now.</p></div>
      )}
    </main>
  );
};

export default HomePage;
