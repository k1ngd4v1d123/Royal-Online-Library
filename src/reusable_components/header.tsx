import { Link } from 'react-router-dom'
import logo from '../assets/book-image.png'
import { useAuth } from '../context/AuthContext.tsx'

interface HeaderProps {
  query: string;
  setQuery: (q: string) => void;
}

const Header = ({query, setQuery}: HeaderProps) => {
  const { user, logout } = useAuth();

  return(
    <header>
      <div className="logo-container">
        <img src={logo} alt="logo" className="logo"/>
        <h2>Royal Online Library</h2>
      </div>
      <div>
        <input type="search" placeholder="search for books..." className="search-bar" value={query} onChange={(e) => setQuery(e.target.value)}/>
      </div>
      <nav className="links">
        <Link to='/'>Home</Link>
        <Link to='/Library'>Library</Link>
        <Link to='/Dashboard'>Dashboard</Link>
        <Link to='/Login'>Login</Link>
        {/* <select>
          <option>Categories</option>
          <option>more</option>
          <option>exc</option>
          <option>idunno</option>
        </select> */}
        <button onClick={logout} className="logout">Log Out</button>
      </nav>
    </header>
  );
}

export default Header