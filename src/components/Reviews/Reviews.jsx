import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router';
import axios from 'axios';
import { getMovieReviews } from '../../services/movieService';

const Reviews = () => {
	const [reviews, setReviews] = useState([]);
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
			setReviews([]);

			try {
				const data = await getMovieReviews(movieId, {
					signal: controller.signal
				});
				setReviews(data);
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
		return <p>Loading reviews...</p>;
	}

	if (error) {
		return <p>Something went wrong while loading reviews.</p>;
	}

	if (reviews.length === 0) {
		return <p>We don't have any reviews for this movie.</p>;
	}

	return (
		<ul
			style={{
				listStyle: 'none',
				padding: 0,
				display: 'grid',
				gap: '16px'
			}}
		>
			{reviews.map(({ id, author_details, author, content, created_at }) => {
				const rating = author_details?.rating;
				const reviewDate = new Date(created_at).toLocaleDateString();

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
						<h3>{author}</h3>
						<p>{reviewDate}</p>
						<p>Rating: {rating ?? 'Not rated'}</p>
						<p>{content}</p>
					</li>
				);
			})}
		</ul>
	);
};

export default Reviews;
