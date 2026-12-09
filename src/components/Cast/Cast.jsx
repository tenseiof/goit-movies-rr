import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router';
import axios from 'axios';
import { getMovieCredits } from '../../services/movieService';

const IMG_BASE_URL = 'https://image.tmdb.org/t/p/';
const PLACEHOLDER_AVATAR = 'https://placehold.co/300x450/191b23/f5f5f7?text=No+Photo';

const Cast = () => {
  const [cast, setCast] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const controllerRef = useRef(null);
  const { movieId } = useParams();

  useEffect(() => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const fetchCast = async () => {
      setIsLoading(true);
      setError(null);
      setCast([]);
      try {
        const data = await getMovieCredits(movieId, { signal: controller.signal });
        setCast(data);
      } catch (error) {
        const isCanceled = axios.isCancel(error) || axios.isCancel(error?.cause);
        if (!isCanceled) { console.error(error); setError(error); }
      } finally {
        if (controllerRef.current === controller) setIsLoading(false);
      }
    };
    fetchCast();
    return () => controller.abort();
  }, [movieId]);

  if (isLoading) return <div className='state-message'><span className='spinner' /><p>Loading cast...</p></div>;
  if (error) return <div className='state-message'><h3>Couldn't load the cast</h3><p>Please try again later.</p></div>;
  if (cast.length === 0) return <div className='state-message'><h3>No cast information</h3><p>Cast details are not available for this movie.</p></div>;

  return (
    <ul className='cast-grid'>
      {cast.map(({ id, name, character, profile_path }) => {
        const photoUrl = profile_path ? `${IMG_BASE_URL}w300${profile_path}` : PLACEHOLDER_AVATAR;
        return <li className='cast-card' key={id}>
          <img className='cast-photo' src={photoUrl} alt={name} loading='lazy' />
          <div className='cast-info'><h3 className='cast-name'>{name}</h3><p className='cast-character'>{character || 'Role unknown'}</p></div>
        </li>;
      })}
    </ul>
  );
};

export default Cast;
