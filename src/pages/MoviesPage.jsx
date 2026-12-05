import { useEffect, useRef, useState } from 'react';
import axios from 'axios';

import { getMoviesByQuery } from '../services/movieService';
import Movie from '../components/Movie/Movie';

const MoviesPage = () => {
	const [movies, setMovies] = useState([]);
	const [query, setQuery] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);
	const [hasSearched, setHasSearched] = useState(false);
	const [searchedQuery, setSearchedQuery] = useState('');

	const controllerRef = useRef(null);

	useEffect(() => {
		return () => {
			controllerRef.current?.abort();
		};
	}, []);

	const handleAddMovie = async query => {
		if (controllerRef.current) {
			controllerRef.current.abort();
		}

		const controller = new AbortController();
		controllerRef.current = controller;

		setIsLoading(true);
		setError(null);
		setHasSearched(true);

		try {
			const data = await getMoviesByQuery(query, {
				signal: controller.signal
			});

			setMovies(data);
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

	const handleFormSubmit = e => {
		e.preventDefault();

		const newQuery = query.toLowerCase().trim();
		if (!newQuery) return;

		setSearchedQuery(newQuery);
		handleAddMovie(newQuery);
	};

	return (
		<>
			<form className='form' onSubmit={handleFormSubmit}>
				<input
					id='name'
					type='text'
					name='name'
					className='input'
					onChange={e => setQuery(e.target.value)}
					value={query}
					required
				/>

				<button type='submit' className='button'>
					Search movie
				</button>
			</form>

			{isLoading ? (
				<h2>Loading movies...</h2>
			) : error ? (
				<h2>Something went wrong, try again...</h2>
			) : movies.length > 0 ? (
				<>
					<h2>{`Results for ${searchedQuery} movies:`}</h2>

					{movies.map(movie => (
						<Movie key={movie.id} movie={movie} />
					))}
				</>
			) : (
				hasSearched && <h2>No movies found</h2>
			)}
		</>
	);
};

export default MoviesPage;
