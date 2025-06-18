import Image from 'react-bootstrap/Image';
import { Button } from 'react-bootstrap';
import { LogoutButton } from './AuthComponent';
import { useContext } from "react";
import { UserContext } from "./UserContext";
function Navbar(props){
  const user = useContext(UserContext);
  return (
    <header>
      <nav className="navbar navbar-dark">
        <div className="container-fluid">
          <a
            className="navbar-brand fw-bold orangeText"
            href="/"
          >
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
            !user ? (
              <Button
                className="bottoneLogin bg-gradient"
                href={props.navbarStatus ? "/login" : undefined}
              >
                Login
              </Button>
            ) : (
              <LogoutButton handleLogout={props.handleLogout} user={user} navbarStatus={props.navbarStatus} />
            )
          ) : (
            <Button
              className="bottoneLogin bg-gradient"
              href="/"
            >
              Home page
            </Button>
          )}
        </div>
      </nav>
    </header>
  );
};
  export default Navbar;