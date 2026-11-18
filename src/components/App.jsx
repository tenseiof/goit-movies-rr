import { Route, Routes } from 'react-router';
import Layout from './Layout/Layout';

function App() {
	return (
		<>
			<Routes>
				<Route path='/' element={<Layout />}>
					{/* <Route index element={<HomePage />} /> */}
					<Route path='movies' element={''} />
					<Route path='movies/:movieId' element={''} />
					<Route path='movies/:movieId/cast' element={''} />
					<Route path='movies/:movieId/reviews' element={''} />
				</Route>
			</Routes>
		</>
	);
}

export default App;
