import { NavLink, Link } from 'react-router';

function Header() {
	return (
		<header className='site-header'>
			<Link to='/' className='logo'>
				CINEMATE
			</Link>

			<nav>
				<NavLink
					to='/'
					className={({ isActive }) =>
						isActive ? 'nav-link active' : 'nav-link'
					}
				>
					Home
				</NavLink>
				<NavLink
					to='/movies'
					className={({ isActive }) =>
						isActive ? 'nav-link active' : 'nav-link'
					}
				>
					Movies
				</NavLink>
			</nav>
		</header>
	);
}

export default Header;
