import Image from 'react-bootstrap/Image';
import { Button } from 'react-bootstrap';
const Navbar = (props) => (
  <header>
    <nav className="navbar navbar-dark">
      <div className="container-fluid">
        <a className="navbar-brand fw-bold orangeText" href="/">
          <Image
            src="blackCat.png"
            alt="Logo"
            width="40"
            height="40"
            className="d-inline-block align-text-top"
          />
          Stuff Happens
        </a>
        {!props.loginPage ? (
          !props.user ? (
            <Button className="bottoneLogin bg-gradient" href="/login">
              Login
            </Button>
          ) : (
            <Button className="bottoneLogin bg-gradient" href="#">
              Logout {props.user.username}
            </Button>
          )
        ) : (
          <Button className="bottoneLogin bg-gradient" href="/">
            Home page
          </Button>
        )}
      </div>
    </nav>
  </header>
);
  export default Navbar;