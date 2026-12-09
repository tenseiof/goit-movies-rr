import { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useParams } from 'react-router';
import axios from 'axios';
import { getMovieById } from '../../services/movieService';

const IMG_BASE_URL = 'https://image.tmdb.org/t/p/';
const PLACEHOLDER_POSTER = 'https://placehold.co/300x450?text=No+Poster';

const MovieDetails = () => {
	const [movie, setMovie] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState(null);

	const controllerRef = useRef(null);
	const { movieId } = useParams();

	const location = useLocation();
	const backLink = location.state?.from ?? '/';

	useEffect(() => {
		if (controllerRef.current) {
			controllerRef.current.abort();
		}

		const controller = new AbortController();
		controllerRef.current = controller;

		const fetchMovie = async () => {
			setIsLoading(true);
			setError(null);
			setMovie(null);

			try {
				const data = await getMovieById(movieId, {
					signal: controller.signal
				});
				setMovie(data);
			} catch (error) {
				const isCanceled =
					axios.isCancel(error) || axios.isCancel(error?.cause);

				if (!isCanceled) {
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

	const {
		title,
		release_date,
		vote_average,
		overview,
		poster_path,
		backdrop_path,
		genres = []
	} = movie;

	const releaseYear = release_date
		? new Date(release_date).getFullYear()
		: 'N/A';
	const userScore =
		vote_average != null ? `${Math.round(vote_average * 10)}%` : 'NR';
	const posterUrl = poster_path
		? `${IMG_BASE_URL}w500${poster_path}`
		: PLACEHOLDER_POSTER;
	const backdropUrl = backdrop_path
		? `${IMG_BASE_URL}w1280${backdrop_path}`
		: null;

	return (
		<>
			<Link to={backLink}>← Go back</Link>
			<section
				style={
					backdropUrl
						? {
								backgroundImage: `url(${backdropUrl})`,
								backgroundSize: 'cover',
								backgroundPosition: 'center'
							}
						: { backgroundColor: '#fff' }
				}
			>
				<article>
					<img
						src={posterUrl}
						alt={`${title} poster`}
						width={300}
						height={450}
					/>

					<div>
						<h1>
							{title} <span>({releaseYear})</span>
						</h1>

						<p>User Score: {userScore}</p>

						<h2>Overview</h2>
						<p>{overview || 'No overview available.'}</p>

						{genres.length > 0 && (
							<>
								<h2>Genres</h2>
								<ul>
									{genres.map(({ id, name }) => (
										<li key={id}>{name}</li>
									))}
								</ul>
							</>
						)}
					</div>
				</article>
			</section>

			<section>
				<h3>Additional information</h3>
				<ul>
					<li>
						<Link to='cast' state={location.state}>
							Cast
						</Link>
					</li>
					<li>
						<Link to='reviews' state={location.state}>
							Reviews
						</Link>
					</li>
				</ul>
				<Outlet />
			</section>
		</>
	);
};

export default MovieDetails;
