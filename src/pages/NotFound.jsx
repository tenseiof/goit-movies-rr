import { Link } from 'react-router';

const NotFound = () => (
  <main className='page-shell not-found'>
    <p className='not-found-code'>404</p>
    <h1>Lost in the credits?</h1>
    <p>The page you're looking for doesn't exist.</p>
    <Link className='primary-link' to='/'>Back to home <span aria-hidden='true'>↗</span></Link>
  </main>
);

export default NotFound;
