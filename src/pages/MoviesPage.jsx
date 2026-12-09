import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import axios from 'axios';

import { getMoviesByQuery } from '../services/movieService';
import Movie from '../components/Movie/Movie';

const MoviesPage = () => {
	const [searchParams, setSearchParams] = useSearchParams();
	const urlQuery = searchParams.get('query') ?? '';

	const [movies, setMovies] = useState([]);
	const [loadingQuery, setLoadingQuery] = useState(null);
	const [error, setError] = useState(null);

	const isLoading = loadingQuery === urlQuery && Boolean(urlQuery);

	useEffect(() => {
		if (!urlQuery.trim()) return;

		const controller = new AbortController();

		const fetchMovies = async () => {
			setLoadingQuery(urlQuery);
			setMovies([]);
			setError(null);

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
				}
			} finally {
				if (!controller.signal.aborted) {
					setLoadingQuery(null);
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

		const formData = new FormData(e.currentTarget);
		const newQuery = formData.get('query').trim().toLowerCase();

		if (!newQuery || newQuery === urlQuery) return;

		setSearchParams({ query: newQuery });
	};

	return (
		<>
			<form key={urlQuery} className='form' onSubmit={handleFormSubmit}>
				<input
					id='name'
					type='text'
					name='query'
					className='input'
					defaultValue={urlQuery}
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
			) : urlQuery && movies.length > 0 ? (
				<>
					<h2>Results for {urlQuery} movies:</h2>

					<ul>
						{movies.map(movie => (
							<Movie key={movie.id} movie={movie} />
						))}
					</ul>
				</>
			) : (
				urlQuery && <h2>No movies found</h2>
			)}
		</>
	);
};

export default MoviesPage;
