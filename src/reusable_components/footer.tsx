import { Link } from 'react-router-dom'

const Footer = () => {
  return(
    <footer>
      <h3>Royal Online Library &copy; 2025</h3>
      <nav className="links">
        <Link to='/'>About Us</Link>
        <Link to='/Library'>Contact</Link>
        <Link to='/Dashboard'>Privacy Terms</Link>
      </nav>
    </footer>
  );
}

export default Footer