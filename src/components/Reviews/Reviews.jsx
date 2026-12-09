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
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    const fetchReviews = async () => {
      setIsLoading(true);
      setError(null);
      setReviews([]);
      try {
        const data = await getMovieReviews(movieId, { signal: controller.signal });
        setReviews(data);
      } catch (error) {
        const isCanceled = axios.isCancel(error) || axios.isCancel(error?.cause);
        if (!isCanceled) { console.error(error); setError(error); }
      } finally {
        if (controllerRef.current === controller) setIsLoading(false);
      }
    };
    fetchReviews();
    return () => controller.abort();
  }, [movieId]);

  if (isLoading) return <div className='state-message'><span className='spinner' /><p>Loading reviews...</p></div>;
  if (error) return <div className='state-message'><h3>Couldn't load reviews</h3><p>Please try again later.</p></div>;
  if (reviews.length === 0) return <div className='state-message'><h3>No reviews yet</h3><p>There are no user reviews available for this movie.</p></div>;

  return (
    <ul className='reviews-list'>
      {reviews.map(({ id, author_details, author, content, created_at }) => {
        const rating = author_details?.rating;
        const reviewDate = created_at ? new Date(created_at).toLocaleDateString() : 'Date unavailable';
        return <li className='review-card' key={id}>
          <div className='review-topline'><div><h3 className='review-author'>{author || 'Anonymous'}</h3><span className='review-date'>{reviewDate}</span></div><span className='review-rating'>{rating != null ? `★ ${rating}/10` : 'Not rated'}</span></div>
          <p className='review-content'>{content}</p>
        </li>;
      })}
    </ul>
  );
};

export default Reviews;
