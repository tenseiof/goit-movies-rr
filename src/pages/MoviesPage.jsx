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
				if (!controller.signal.aborted) setLoadingQuery(null);
			}
		};
		fetchMovies();
		return () => controller.abort();
	}, [urlQuery]);

	const handleFormSubmit = e => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const newQuery = formData.get('query').trim();
		if (!newQuery) return;
		if (newQuery.toLowerCase() === urlQuery.toLowerCase()) {
			return;
		}
		setSearchParams({ query: newQuery });
	};

	return (
		<main className='page-shell'>
			<span className='eyebrow'>Explore the collection</span>
			<h1 className='page-heading'>Find your next movie</h1>
			<p className='page-subtitle'>
				Search thousands of movies and find something you'll love.
			</p>
			<form key={urlQuery} className='search-panel' onSubmit={handleFormSubmit}>
				<input
					className='search-input'
					type='search'
					name='query'
					placeholder='Search by movie title...'
					defaultValue={urlQuery}
					aria-label='Movie title'
					required
				/>
				<button className='search-button' type='submit'>
					Search <span aria-hidden='true'>↗</span>
				</button>
			</form>

			{isLoading ? (
				<div className='state-message'>
					<span className='spinner' />
					<p>Searching the movie database...</p>
				</div>
			) : error ? (
				<div className='state-message'>
					<h2>Search failed</h2>
					<p>Something went wrong. Please try again.</p>
				</div>
			) : urlQuery && movies.length > 0 ? (
				<>
					<h2 className='results-title'>
						Results for “{urlQuery}”{' '}
						<span className='results-count'>({movies.length})</span>
					</h2>
					<ul className='movie-grid'>
						{movies.map(movie => (
							<Movie key={movie.id} movie={movie} />
						))}
					</ul>
				</>
			) : urlQuery ? (
				<div className='state-message'>
					<h2>No matches found</h2>
					<p>Try another title or check the spelling.</p>
				</div>
			) : (
				<div className='state-message'>
					<h2>Ready when you are</h2>
					<p>Enter a movie title above to start exploring.</p>
				</div>
			)}
		</main>
	);
};

export default MoviesPage;
