import { useActionState, useState, useEffect } from "react";
import { Form, Button, Alert, Container } from "react-bootstrap";
import { useNavigate } from "react-router";
import { Link } from "react-router";

function LoginForm(props) {
  const navigate = useNavigate();
  const [waiting, setWaiting] = useState(false);
  const [state, formAction] = useActionState(loginFunction, {
    username: "",
    password: "",
  });
  useEffect(() => {
    props.setLoginPage(true); // 👉 attiva quando il componente viene montato
  }, []);
  async function loginFunction(prevState, formData){
    const credentials = {
      username: formData.get("username"),
      password: formData.get("password"),
    };
    if (credentials.username.trim() === "") {
      credentials.error = "The username text can't be empty ";
      return credentials;
    }else if (credentials.password.trim() === "") {
      credentials.error = "The password text can't be empty ";
      return credentials;
    }
    setWaiting(true);
    try {
        await props.handleLogin(credentials);
        setWaiting(false);
        props.setLoginPage(false);
        if (props.message.msg === "") {
          navigate("/game");
        }
        
    }
    catch (error) {
        setWaiting(false);
        return {error: "Login failed. Check your credentials."};
    }

  };
  return (
    <>
      {waiting && (
        <Alert variant="warning">
          Please, wait for the server's response...
        </Alert>
      )}
      <Container className="d-flex justify-content-center align-items-center min-vh-100">
        <Form action={formAction} className="col-3 mx-auto mt-5">
          <Form.Group className="mb-3 text-center">
            <Form.Label className="text-light fw-bold">Username</Form.Label>
            <Form.Control
              name="username"
              type="text"
              required={true}
              minLength={2}
              defaultValue={state?.username}
            ></Form.Control>
          </Form.Group>
          <Form.Group className="mb-3 text-center">
            <Form.Label className="text-light fw-bold">Password</Form.Label>
            <Form.Control
              name="password"
              type="password"
              required={true}
              minLength={8}
              defaultValue={state?.password}
            ></Form.Control>
          </Form.Group>
          {state?.error && <Alert variant="secondary">{state.error}</Alert>}
          {props.message && (
            <Alert
              variant={props.message.type}
              onClose={() => props.setMessage("")}
              dismissible
            >
              {props.message.msg}
            </Alert>
          )}
          <div className="formButton-container">
            <Button
              variant="primary"
              type="submit"
              className="formButton w-100 fw-bold"
              disabled={waiting}
            >
              Login
            </Button>
            <Link className="formButton w-100 no-underline fw-bold" to={`/`} disabled={waiting}>
              Cancel
            </Link>
          </div>
        </Form>
      </Container>
    </>
  );
}

function LogoutButton(props) {
  return (
    <Button
      className="bottoneLogin bg-gradient"
      href={props.navbarStatus ? "/" : undefined}
      onClick={() => {
        if (props.navbarStatus) {
          props.handleLogout();
        }
      }}
    >
      Logout {props.user.username}
    </Button>
  );
}

export { LoginForm, LogoutButton };
