import Movie from '../components/Movie/Movie';
import { useEffect, useState } from 'react';
import { getTrendingMovies } from '../services/movieService';

const HomePage = () => {
	const [movies, setMovies] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchMovies = async () => {
			try {
				const data = await getTrendingMovies();
				setMovies(data);
			} catch (error) {
				console.error(error);
				setError(error);
			} finally {
				setIsLoading(false);
			}
		};

		fetchMovies();
	}, []);

	return (
		<>
			{isLoading ? (
				<h2>Loading movies...</h2>
			) : error ? (
				<h2>{`Something went wrong, try again... Error:${error.message}`}</h2>
			) : (
				movies.length > 0 && (
					<>
						<h2>Trending today</h2>
						<ul>
							{movies.map(movie => (
								<Movie key={movie.id} movie={movie} />
							))}
						</ul>
					</>
				)
			)}
		</>
	);
};

export default HomePage;
