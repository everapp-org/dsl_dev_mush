import React from 'react';
import { ValidatedField, translate } from 'react-jhipster';
import { Alert, Button, Col, Form, ModalBody, ModalFooter, ModalHeader, Row } from 'reactstrap';
import { Link } from 'react-router-dom';
import { type FieldError, useForm } from 'react-hook-form';
import FocusTrapModal from 'app/shared/layout/modal/focus-trap-modal';

export interface ILoginModalProps {
  showModal: boolean;
  loginError: boolean;
  redirectMessage?: string;
  handleLogin: (username: string, password: string, rememberMe: boolean) => void;
  handleClose: () => void;
}

const LoginModal = (props: ILoginModalProps) => {
  const login = ({ username, password, rememberMe }) => {
    props.handleLogin(username, password, rememberMe);
  };

  const {
    handleSubmit,
    register,
    formState: { errors, touchedFields },
  } = useForm({ mode: 'onTouched' });

  const { loginError, redirectMessage, handleClose } = props;

  const handleLoginSubmit = e => {
    handleSubmit(login)(e);
  };

  return (
    <FocusTrapModal isOpen={props.showModal} toggle={handleClose} backdrop="static" id="login-page" autoFocus={false}>
      <Form onSubmit={handleLoginSubmit}>
        <ModalHeader id="signin-title" data-cy="signInTitle" tag="h2" toggle={handleClose}>
          {translate('login.title', null, 'Sign in')}
        </ModalHeader>
        <ModalBody>
          <Row>
            <Col md="12">
              {redirectMessage ? (
                <Alert color="warning" data-cy="redirectMessage">
                  {redirectMessage}
                </Alert>
              ) : null}
              {loginError ? (
                <Alert color="danger" data-cy="loginError">
                  <strong>{translate('login.messages.error.title', null, 'Failed to sign in!')}</strong>{' '}
                  {translate('login.messages.error.text', null, 'Please check your credentials and try again.')}
                </Alert>
              ) : null}
            </Col>
            <Col md="12">
              <ValidatedField
                name="username"
                label={translate('login.form.username.label', null, 'Username')}
                placeholder={translate('login.form.username.placeholder', null, 'Enter your username')}
                required
                autoFocus
                id="login-username"
                data-cy="login-username"
                validate={{ required: translate('login.form.username.required', null, 'Username cannot be empty!') }}
                register={register}
                error={errors.username as FieldError}
                isTouched={touchedFields.username}
              />
              <ValidatedField
                name="password"
                type="password"
                label={translate('login.form.password.label', null, 'Password')}
                placeholder={translate('login.form.password.placeholder', null, 'Enter your password')}
                required
                id="login-password"
                data-cy="login-password"
                validate={{ required: translate('login.form.password.required', null, 'Password cannot be empty!') }}
                register={register}
                error={errors.password as FieldError}
                isTouched={touchedFields.password}
              />
              <ValidatedField
                name="rememberMe"
                data-cy="login-remember-me"
                type="checkbox"
                check
                label={translate('login.form.rememberme', null, 'Keep me signed in')}
                value={true}
                register={register}
              />
            </Col>
          </Row>
          <div className="mt-1">&nbsp;</div>
          <Alert color="warning">
            <Link to="/account/reset/request" data-cy="forgetYourPasswordSelector">
              {translate('login.password.forgot', null, 'Did you forget your password?')}
            </Link>
          </Alert>
          <Alert color="warning">
            <span>{translate('login.register.noaccount', null, "You don't have an account yet?")}</span>{' '}
            <Link to="/account/register">{translate('login.register.link', null, 'Register a new account')}</Link>
          </Alert>
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={handleClose}>
            {translate('global.action.cancel', null, 'Cancel')}
          </Button>{' '}
          <Button color="primary" type="submit" id="login-submit" data-cy="login-submit">
            {translate('login.form.button', null, 'Sign in')}
          </Button>
        </ModalFooter>
      </Form>
    </FocusTrapModal>
  );
};

export default LoginModal;
