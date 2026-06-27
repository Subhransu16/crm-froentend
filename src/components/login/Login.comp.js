import React from "react";
import PropTypes from "prop-types";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

export const LoginForm = ({ handleOnChange, handleOnSubmit, formSwitcher, email, pass }) => {
  return (
    <Container fluid>
      <Row className="justify-content-center">
        <Col xs={12}>
          <h2 style={{ color: "#17c0eb" }} className="text-center mb-3">Client Login</h2>
          <hr />
          <Form autoComplete="off" onSubmit={handleOnSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={email}
                onChange={handleOnChange}
                placeholder="Enter email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={pass}
                onChange={handleOnChange}
                placeholder="Enter password"
                required
              />
            </Form.Group>

            <div className="d-grid mt-3">
              <Button variant="primary" type="submit">
                Login
              </Button>
            </div>
          </Form>
          <hr />
        <div className="text-center">
  <a href="#!" onClick={() => formSwitcher("reset")} style={{ color: "#5ba8ff" }}>
    Forgot Password?
  </a>
</div>
        </Col>
      </Row>
    </Container>
  );
};

LoginForm.propTypes = {
  handleOnChange: PropTypes.func.isRequired,
  handleOnSubmit: PropTypes.func.isRequired,
  formSwitcher: PropTypes.func.isRequired,
  email: PropTypes.string.isRequired,
  pass: PropTypes.string.isRequired,
};

export default LoginForm;