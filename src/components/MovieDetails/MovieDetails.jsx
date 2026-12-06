import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router';
import { getMovieById } from '../../services/movieService';
import axios from 'axios';

const MovieDetails = () => {
	const [movie, setMovie] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	const controllerRef = useRef(null);
	const { movieId } = useParams();

	useEffect(() => {
		if (controllerRef.current) {
			controllerRef.current.abort();
		}

		const controller = new AbortController();
		controllerRef.current = controller;

		const fetchMovie = async () => {
			setIsLoading(true);
			setError(null);

			try {
				const data = await getMovieById(movieId);
				setMovie(data);
			} catch (error) {
				if (!axios.isCancel(error)) {
					console.error(error);
					setError(error);
				}
			} finally {
				if (controllerRef.current === controller) {
					setIsLoading(false);
				}
			}
		};

		fetchMovie();

		return () => {
			controllerRef.current?.abort();
		};
	}, [movieId]);

	if (isLoading) {
		return <h2>Loading...</h2>;
	}

	if (error) {
		return <h2>Something went wrong</h2>;
	}

	if (!movie) {
		return null;
	}

	return <></>;
};

export default MovieDetails;
