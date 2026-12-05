import React from 'react';
import { translate } from 'react-jhipster';
import MenuItem from 'app/shared/layout/menus/menu-item';
import { useAppSelector } from 'app/config/store';

import { NavDropdown } from './menu-components';

const accountMenuItemsAuthenticated = () => (
  <>
    <MenuItem icon="wrench" to="/account/settings" data-cy="settings">
      {translate('global.menu.account.settings', null, 'Settings')}
    </MenuItem>
    <MenuItem icon="lock" to="/account/password" data-cy="passwordItem">
      {translate('global.menu.account.password', null, 'Password')}
    </MenuItem>
    <MenuItem icon="sign-out-alt" to="/logout" data-cy="logout">
      {translate('global.menu.account.logout', null, 'Sign out')}
    </MenuItem>
  </>
);

const accountMenuItems = () => (
  <>
    <MenuItem id="login-item" icon="sign-in-alt" to="/login" data-cy="login">
      {translate('global.menu.account.login', null, 'Sign in')}
    </MenuItem>
    <MenuItem icon="user-plus" to="/account/register" data-cy="register">
      {translate('global.menu.account.register', null, 'Register')}
    </MenuItem>
  </>
);

export const AccountMenu = ({ isAuthenticated = false }) => {
  const account = useAppSelector(state => state.authentication.account);
  const username = account?.login || 'Account';
  const role = account?.authorities?.[0] ? account.authorities[0].replace('ROLE_', '') : '';

  const displayName =
    isAuthenticated && account?.login ? `${username} ${role ? `(${role})` : ''}` : translate('global.menu.account.main', null, 'Account');

  return (
    <NavDropdown icon="user" name={displayName} id="account-menu" data-cy="accountMenu">
      {isAuthenticated && accountMenuItemsAuthenticated()}
      {!isAuthenticated && accountMenuItems()}
    </NavDropdown>
  );
};

export default AccountMenu;
