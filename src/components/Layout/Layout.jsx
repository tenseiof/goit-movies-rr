import { Outlet } from 'react-router';

const Layout = () => {
	return (
		<>
			<div>Header</div>
			<Outlet />
		</>
	);
};

export default Layout;
