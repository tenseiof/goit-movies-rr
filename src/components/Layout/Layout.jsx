import { Outlet } from 'react-router';
import Header from '../Header/Header';

const Layout = () => (
  <>
    <Header />
    <Outlet />
    <footer className='site-footer'>CINEMATE · Discover your next favorite movie</footer>
  </>
);

export default Layout;
