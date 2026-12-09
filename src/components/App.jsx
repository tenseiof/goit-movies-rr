import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router';

import Layout from './Layout/Layout';
const HomePage = lazy(() => import('../pages/HomePage'));
const MoviesPage = lazy(() => import('../pages/MoviesPage'));
const MovieDetails = lazy(() => import('./MovieDetails/MovieDetails'));

const Cast = lazy(() => import('./Cast/Cast'));
const Reviews = lazy(() => import('./Reviews/Reviews'));
const NotFound = lazy(() => import('../pages/NotFound'));

function App() {
	return (
		<Suspense fallback={<main className='page-shell'><div className='state-message'><span className='spinner' /><p>Loading page...</p></div></main>}>
			<Routes>
				<Route path='/' element={<Layout />}>
					<Route index element={<HomePage />} />

					<Route path='movies' element={<MoviesPage />} />

					<Route path='movies/:movieId' element={<MovieDetails />}>
						<Route path='cast' element={<Cast />} />
						<Route path='reviews' element={<Reviews />} />
					</Route>
				</Route>

				<Route path='*' element={<NotFound />} />
			</Routes>
		</Suspense>
	);
}

export default App;
