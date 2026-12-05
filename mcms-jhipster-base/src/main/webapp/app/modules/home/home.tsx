import './home.scss';

import React from 'react';
import { translate } from 'react-jhipster';
import { Link } from 'react-router-dom';

import { Alert, Col, Row } from 'reactstrap';

import { useAppSelector } from 'app/config/store';
import Dashboard from 'app/modules/dashboard/dashboard';

export const Home = () => {
  const account = useAppSelector(state => state.authentication.account);
  const isAuthenticated = useAppSelector(state => state.authentication.isAuthenticated);

  // If user is authenticated, show dashboard
  if (isAuthenticated && account?.login) {
    return <Dashboard />;
  }

  // Otherwise, show login page
  return (
    <Row>
      <Col md="3" className="pad">
        <span className="hipster rounded" role="img" aria-label="Decorative mushroom cultivation illustration" />
      </Col>
      <Col md="9">
        <h1 id="home-title" data-cy="homeTitle" className="display-4">
          {translate('home.title', null, 'Mushroom Cultivation Management System')}
        </h1>
        <p className="lead">{translate('home.subtitle', null, 'Commercial Mushroom Farming Management')}</p>
        <div>
          <Alert color="warning">
            {translate('home.signin.please', null, 'Please')}
            <span>&nbsp;</span>
            <Link to="/login" className="alert-link" data-cy="home-signin-link">
              {translate('home.signin.link', null, 'sign in')}
            </Link>
            <span>&nbsp;</span>
            {translate('home.signin.rest', null, 'to access the system.')}
          </Alert>
        </div>
      </Col>
    </Row>
  );
};

export default Home;
