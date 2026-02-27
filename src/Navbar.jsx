import { Link } from "react-router-dom"
function Navbar() {
    return(
        <div>
          <h1>Navbar</h1>
          <nav>
            <ul>
                <li>
                    <Link to='/home'>Home</Link>
                </li>
                <li>
                    <Link to='/about'>About</Link>
                </li>
                <li>
                    <Link to='/contc'>Contact</Link>
                </li>
            </ul>
          </nav>
        </div>
    )
}

export default Navbar