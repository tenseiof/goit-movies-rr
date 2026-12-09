import { Link, useLocation } from 'react-router';

const Movie = ({ movie }) => {
	const location = useLocation();

	return (
		<li>
			<Link
				to={`/movies/${movie.id}`}
				state={{ from: `${location.pathname}${location.search}` }}
			>
				{movie.title}
			</Link>
		</li>
	);
};

export default Movie;
