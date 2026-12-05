# mush-lab

mush-lab is a test product for tafbase v5. It is a copy of `dsl_dev_mush` with more test targets.
It has two builds on two ports. The builds have different locators.
The UI has three languages. One language writes from right to left.

## Differences from dsl_dev_mush

The original product `dsl_dev_mush` does not change. mush-lab is a git worktree of the original repository.

| item | dsl_dev_mush | mush-lab |
|---|---|---|
| folder | `~/src/dsl_dev_mush` | `~/src/dsl_dev_mush-lab` (lab-v1), `~/src/dsl_dev_mush-lab-v2` (lab-v2) |
| branch | `main` | `product/mush-lab`, `product/mush-lab-v2` |
| tag | none | `lab-v1`, `lab-v2` |
| HTTP port | 8080 | 8181 (lab-v1), 8182 (lab-v2) |
| H2 TCP port | 18080 | 18181 (lab-v1), 18182 (lab-v2) |
| UI languages | en | en, de, ar |
| locators | original | lab-v1 has the original locators. lab-v2 has changed locators. |
| start | `devbox run backend` | systemd user services `mush-lab-v1.service` and `mush-lab-v2.service` |

mush-lab also has these fixes:

1. The worktree has `logs.tsx` and `package-lock.json`. The `.gitignore` of the original ignores them. Without them, a clean checkout does not compile.
2. The three foreign key changesets of 2026-03-23 run after the constraint changesets. A new H2 database needs this order.
3. Liquibase runs before the web server starts (`--application.liquibase.async-start=false`). Without this, a new database can stop with an H2 lock timeout.

## Ports and databases

| build | URL | H2 TCP port | H2 file |
|---|---|---|---|
| lab-v1 | `http://192.168.0.145:8181` | 18181 | `~/src/dsl_dev_mush-lab/mcms-jhipster-base/target/h2db/db/mcms` |
| lab-v2 | `http://192.168.0.145:8182` | 18182 | `~/src/dsl_dev_mush-lab-v2/mcms-jhipster-base/target/h2db/db/mcms` |

Each build has its own H2 file. Liquibase makes the same seed users in each file: `admin`, `user`, `manager`, `operator`.
The test user is `user` with the password `user`.

## Build

Each build uses the dev profile, as the original on port 8080.
The React bundle (webpack dev) goes to `target/classes/static`. Spring Boot supplies it from the classpath.

Do these steps in the worktree of the build:

1. `cd ~/src/dsl_dev_mush-lab` (or `~/src/dsl_dev_mush-lab-v2`).
2. If `mcms-jhipster-base/node_modules` is missing, do `devbox run -- "cd mcms-jhipster-base && npm ci"`.
3. Do `devbox run -- ./lab/build.sh`.

The script makes the bundle, compiles the Java classes and writes `target/lab-classpath.txt`.

## Start and stop

The unit files are in `lab/systemd/`. Do these steps one time:

1. `cp lab/systemd/mush-lab-v1.service ~/.config/systemd/user/` (the file for lab-v2 is `mush-lab-v2.service`).
2. `systemctl --user daemon-reload`
3. `systemctl --user enable --now mush-lab-v1.service`

Other commands:

- Stop: `systemctl --user stop mush-lab-v1.service`
- Log: `journalctl --user -u mush-lab-v1.service`
- Start without systemd: `./lab/run.sh 8181`
- Database check: `./lab/db-check.sh 8181`

A new empty database: stop the service, remove `mcms-jhipster-base/target/h2db`, then start the service.
User services continue after logout because linger is on for the user `gpetrov`.

## Locator changes from lab-v1 to lab-v2

The function of each element is the same. Only the locator or the text changes.

| page | element | lab-v1 | lab-v2 |
|---|---|---|---|
| Sign in | title | `#login-title[data-cy=loginTitle] > h5.modal-title` | `#signin-title[data-cy=signInTitle] > h2.modal-title` |
| Sign in | username | `#username[data-cy=username]`, placeholder "Your username" | `#login-username[data-cy=login-username]`, placeholder "Enter your username" |
| Sign in | password | `#password[data-cy=password]`, placeholder "Your password" | `#login-password[data-cy=login-password]`, placeholder "Enter your password" |
| Sign in | remember me | `input[name=rememberMe]`, label "Remember me" | `input[name=rememberMe][data-cy=login-remember-me]`, label "Keep me signed in" |
| Sign in | sign-in button | `button[data-cy=submit]` | `button#login-submit[data-cy=login-submit]` |
| Home (signed in) | heading | `h1`, text "Dashboard" | `h2#dashboard-heading.dashboard-heading[data-cy=dashboardHeading]`, text "Production overview" |
| Home (not signed in) | title | `h1.display-4` | `h1#home-title.display-4[data-cy=homeTitle]` |
| Home (not signed in) | sign-in link | `a.alert-link` | `a.alert-link[data-cy=home-signin-link]` |
| all pages | navbar | `nav[data-cy=navbar]` | `nav[data-cy=main-navbar]` |

The changed texts in German and Arabic:

| key | de lab-v1 | de lab-v2 | ar lab-v1 | ar lab-v2 |
|---|---|---|---|---|
| username placeholder | Ihr Benutzername | Benutzernamen eingeben | اسم المستخدم الخاص بك | أدخل اسم المستخدم |
| password placeholder | Ihr Passwort | Passwort eingeben | كلمة المرور الخاصة بك | أدخل كلمة المرور |
| remember me | Angemeldet bleiben | Eingeloggt bleiben | تذكرني | أبقني متصلًا |
| home heading | Übersicht | Produktionsübersicht | لوحة المعلومات | نظرة عامة على الإنتاج |

## Languages

| code | name | direction |
|---|---|---|
| `en` | English | `ltr` (default) |
| `de` | Deutsch | `ltr` |
| `ar` | العربية | `rtl` |

The translations are in `mcms-jhipster-base/src/main/webapp/i18n/<code>/*.json`.
The build merges them into `/i18n/<code>.json`.
Translated parts: the sign-in page, the navbar, the sidebar, the home page, the dashboard heading, the entity menu and the entity list headings.
Other texts stay in English.

The page sets `lang` and `dir` on the `html` element. Arabic gives `<html lang="ar" dir="rtl">`.
mush-lab does not load an RTL Bootstrap stylesheet. Only the `dir` attribute changes the layout.

A test can select the language in four ways. The first way that applies sets the language.

1. URL parameter: add `?lang=de` to the URL, for example `/login?lang=ar`. The page also writes the value to the session storage.
2. Session storage: the key is `locale`. The value is JSON text, for example `"de"` with the quotes. Set it, then load the page again.
3. Language menu: the navbar menu `[data-cy=localeMenu]` has the items `[data-cy=locale-en]`, `[data-cy=locale-de]` and `[data-cy=locale-ar]`. A click writes the session storage key.
4. Account `langKey`: after sign-in, the app uses the `langKey` of the account if the session storage has no `locale` key. The seed users have `en`.

The session storage belongs to one browser tab. A new tab starts in English, or with the account `langKey`.

## Later steps (not built yet)

These items are not built yet:

- A mail catcher with SMTP and POP3, and mails with an XML attachment.
- A small SOAP service.
- Read-only database access for the test user.
- A second web module with its own pages.
- A small Android wrapper app for the web UI.
