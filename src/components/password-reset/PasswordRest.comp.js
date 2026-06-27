import React from "react";
import PropTypes from "prop-types";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

export const ResetPassword = ({ handleOnChange, handleOnResetSubmit, formSwitcher, email }) => {
  return (
    <Container fluid>
      <Row className="justify-content-center">
        <Col xs={12}>
          <h2 style={{ color: "#17c0eb" }} className="text-center mb-3">Reset Password</h2>
          <hr />
          <Form autoComplete="off" onSubmit={handleOnResetSubmit}>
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

            <div className="d-grid mt-3">
              <Button variant="primary" type="submit">
                Send Reset Link
              </Button>
            </div>
          </Form>
          <hr />
          <div className="text-center">
  <a href="#!" onClick={() => formSwitcher("login")} style={{ color: "#5ba8ff" }}>
    Back to Login
  </a>
</div>
        </Col>
      </Row>
    </Container>
  );
};

ResetPassword.propTypes = {
  handleOnChange: PropTypes.func.isRequired,
  handleOnResetSubmit: PropTypes.func.isRequired,
  formSwitcher: PropTypes.func.isRequired,
  email: PropTypes.string.isRequired,
};

export default ResetPassword;