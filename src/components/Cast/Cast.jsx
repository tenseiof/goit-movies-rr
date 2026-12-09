import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router';
import axios from 'axios';
import { getMovieCredits } from '../../services/movieService';

const IMG_BASE_URL = 'https://image.tmdb.org/t/p/';
const PLACEHOLDER_AVATAR = 'https://placehold.co/300x450?text=No+Photo';

const Cast = () => {
	const [cast, setCast] = useState([]);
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
			setCast([]);

			try {
				const data = await getMovieCredits(movieId, {
					signal: controller.signal
				});
				setCast(data);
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
		return <p>Loading cast...</p>;
	}

	if (error) {
		return <p>Something went wrong while loading cast.</p>;
	}

	if (cast.length === 0) {
		return <p>We don&apos;t have any cast information for this movie.</p>;
	}

	return (
		<ul
			style={{
				display: 'grid',
				gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
				gap: '20px',
				listStyle: 'none',
				padding: 0,
				marginTop: '16px'
			}}
		>
			{cast.map(({ id, name, character, profile_path }) => {
				const photoUrl = profile_path
					? `${IMG_BASE_URL}w200${profile_path}`
					: PLACEHOLDER_AVATAR;

				return (
					<li
						key={id}
						style={{
							border: '1px solid #e2e8f0',
							borderRadius: '8px',
							overflow: 'hidden',
							backgroundColor: '#fff'
						}}
					>
						<img
							src={photoUrl}
							alt={name}
							width={200}
							height={300}
							loading='lazy'
							style={{
								width: '100%',
								height: '240px',
								objectFit: 'cover',
								display: 'block'
							}}
						/>
						<div style={{ padding: '12px' }}>
							<h4 style={{ margin: '0 0 4px', fontSize: '16px' }}>{name}</h4>
							<p style={{ margin: 0, fontSize: '14px', color: '#475569' }}>
								{character ? `Character: ${character}` : 'Role unknown'}
							</p>
						</div>
					</li>
				);
			})}
		</ul>
	);
};

export default Cast;
