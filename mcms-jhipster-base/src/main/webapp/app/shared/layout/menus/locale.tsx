import React from 'react';
import { DropdownItem } from 'reactstrap';
import { translate } from 'react-jhipster';

import { languages, locales } from 'app/config/languages';
import { NavDropdown } from './menu-components';

export const LocaleMenu = ({ currentLocale, onClick }: { currentLocale: string; onClick: (event) => void }) =>
  locales.length > 1 ? (
    <NavDropdown
      icon="flag"
      name={currentLocale ? languages[currentLocale].name : translate('global.menu.language', null, 'Language')}
      id="locale-menu"
      data-cy="localeMenu"
    >
      {locales.map(locale => (
        <DropdownItem key={locale} value={locale} onClick={onClick} data-cy={`locale-${locale}`} lang={locale}>
          {languages[locale].name}
        </DropdownItem>
      ))}
    </NavDropdown>
  ) : null;

export default LocaleMenu;
