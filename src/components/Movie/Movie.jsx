import { Link } from 'react-router';

const Movie = ({ movie }) => {
	return (
		<li>
			<Link to={`/movies/${movie.id}`}>{movie.title}</Link>
		</li>
	);
};

export default Movie;
