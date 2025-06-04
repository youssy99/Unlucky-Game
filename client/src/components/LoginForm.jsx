import { useActionState, useState } from "react";
import { Form, Button, Alert, Container } from "react-bootstrap";
import { useNavigate, useParams } from "react-router";
import { Link } from "react-router";

function LoginForm() {
  const navigate = useNavigate();

  const [waiting, setWaiting] = useState(false);
  const initialState = {
    email: "",
    password: "",
  };
  const handleSubmit = async (prevState, formData) => {
    const userData = Object.fromEntries(formData.entries());

    if (userData.email.trim() === "") {
      userData.error = "The caption text can't be empty ";
      return userData;
    }
    setWaiting(true);
    //const userId = await API.addCaption(caption);
    /*API.addAssociation(captionId, pictureId).then(() =>
      navigate(`/game`)
    );*/
    return initialState;
  };
  const [state, formAction] = useActionState(handleSubmit, initialState);
  return (
    <>
      {waiting && <Alert variant="secondary"> Please, wait</Alert>}
      {state.error && <Alert variant="secondary">{state.error}</Alert>}
      <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Form action={formAction} className="col-3 mx-auto mt-5">
        <Form.Group className="mb-3 text-center">
          <Form.Label className="text-light fw-bold">Email</Form.Label>
          <Form.Control
            name="email"
            type="text"
            required={true}
            minLength={2}
            defaultValue={state.email}
          ></Form.Control>
        </Form.Group>
        <Form.Group className="mb-3 text-center">
          <Form.Label className="text-light fw-bold">Password</Form.Label>
          <Form.Control
            name="password"
            type="password"
            required={true}
            minLength={8}
            defaultValue={state.password}
          ></Form.Control>
        </Form.Group>
        <div className="formButton-container">
          <Button variant="primary" type="submit" className="formButton w-100 fw-bold">
            Add
          </Button>
          <Link className="formButton w-100 no-underline fw-bold" to={`/`}>
            Cancel
          </Link>
        </div>
      </Form>
        </Container>
    </>
  );
}

export default LoginForm;
