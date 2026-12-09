import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import axios from 'axios';

import { getMoviesByQuery } from '../services/movieService';
import Movie from '../components/Movie/Movie';

const MoviesPage = () => {
	const [searchParams, setSearchParams] = useSearchParams();
	const urlQuery = searchParams.get('query') ?? '';

	const [query, setQuery] = useState(urlQuery);
	const [movies, setMovies] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);
	const [hasSearched, setHasSearched] = useState(false);

	useEffect(() => {
		setQuery(urlQuery);
	}, [urlQuery]);

	useEffect(() => {
		if (!urlQuery.trim()) {
			setMovies([]);
			setError(null);
			setHasSearched(false);
			setIsLoading(false);
			return;
		}

		const controller = new AbortController();

		const fetchMovies = async () => {
			setIsLoading(true);
			setError(null);
			setHasSearched(true);

			try {
				const data = await getMoviesByQuery(urlQuery, {
					signal: controller.signal
				});

				setMovies(data);
			} catch (error) {
				const isCanceled =
					axios.isCancel(error) || axios.isCancel(error?.cause);

				if (!isCanceled) {
					console.error(error);
					setError(error);
					setMovies([]);
				}
			} finally {
				if (!controller.signal.aborted) {
					setIsLoading(false);
				}
			}
		};

		fetchMovies();

		return () => {
			controller.abort();
		};
	}, [urlQuery]);

	const handleFormSubmit = e => {
		e.preventDefault();

		const newQuery = query.trim().toLowerCase();

		if (!newQuery) return;

		if (newQuery === urlQuery) return;

		setSearchParams({ query: newQuery });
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
					<h2>Results for {urlQuery} movies:</h2>

					<ul>
						{movies.map(movie => (
							<Movie key={movie.id} movie={movie} />
						))}
					</ul>
				</>
			) : (
				hasSearched && <h2>No movies found</h2>
			)}
		</>
	);
};

export default MoviesPage;
