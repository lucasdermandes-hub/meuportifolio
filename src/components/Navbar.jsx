import { Link } from "react-router-dom"

function Navbar() {
  return (
    <header>
      <nav>
        <h1>Lucas Fernandes</h1>

        <ul className="menu">
          <li>
            <Link to="/sobre">Sobre Mim</Link>
          </li>

          <li>
            <Link to="/habilidades">Habilidades</Link>
          </li>
          
          <li>
            <Link to="/projetos">Projetos</Link>
          </li>

          <li>
            <Link to="/contato">Contato</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar