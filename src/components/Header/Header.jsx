import { NavLink, Link } from 'react-router';

function Header() {
  return (
    <header className='site-header'>
      <div className='header-inner'>
        <Link to='/' className='logo' aria-label='Cinemate home'>
          <span className='logo-mark'>C</span>
          CINEMATE
        </Link>
        <nav className='site-nav' aria-label='Main navigation'>
          <NavLink to='/' end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
          <NavLink to='/movies' className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Discover</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
