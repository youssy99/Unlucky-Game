import Image from 'react-bootstrap/Image';
const Navbar = (props) => (
  <header>
  <nav className="navbar navbar-dark">
      <div className="container-fluid">
          <a className="navbar-brand text-light fw-bold" href="/">
              <Image src="blackCat.png" alt="Logo" width="40" height="40" className="d-inline-block align-text-top" />
              Stuff Happens
            </a>
            {
              <div className="dropdown">
                  <button className="col btn bottoneLogin dropdown-toggle bg-gradient" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false"><i className="bi bi-person-circle"> Profile</i></button>
                  <ul className="dropdown-menu text-center bottoneLogin">
                      <li><a className="dropdown-item" href="#">Login</a></li>
                      <li><a className="dropdown-item" href="#">Sign up</a></li>
                      <li><a className="dropdown-item" href="#">Logout</a></li>
                  </ul>
            </div>
            }
      </div>
  </nav>
</header>
  );
  export default Navbar;