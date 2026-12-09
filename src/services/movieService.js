import axios from 'axios';

const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization: `Bearer ${TOKEN}`,
  },
});

export const getTrendingMovies = async (options = {}) => {
  try {
    const response = await api.get('/trending/movie/day', {
      params: { language: 'en-US' },
      ...options,
    });
    return response.data.results;
  } catch (error) {
    throw new Error('Something went wrong', { cause: error });
  }
};

export const getMoviesByQuery = async (query, options = {}) => {
  try {
    const response = await api.get('/search/movie', {
      params: { language: 'en-US', query },
      ...options,
    });
    return response.data.results;
  } catch (error) {
    throw new Error('Something went wrong', { cause: error });
  }
};

export const getMovieById = async (id, options = {}) => {
  try {
    const response = await api.get(`/movie/${id}`, {
      params: { language: 'en-US' },
      ...options,
    });
    return response.data;
  } catch (error) {
    throw new Error('Something went wrong', { cause: error });
  }
};

export const getMovieCredits = async (id, options = {}) => {
  try {
    const response = await api.get(`/movie/${id}/credits`, {
      params: { language: 'en-US' },
      ...options,
    });
    return response.data.cast;
  } catch (error) {
    throw new Error('Something went wrong', { cause: error });
  }
};

export const getMovieReviews = async (id, options = {}) => {
  try {
    const response = await api.get(`/movie/${id}/reviews`, {
      params: { language: 'en-US' },
      ...options,
    });
    return response.data.results;
  } catch (error) {
    throw new Error('Something went wrong', { cause: error });
  }
};
