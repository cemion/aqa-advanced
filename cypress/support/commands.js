Cypress.Commands.add('visitWithAuth', (path = '/') => {
  cy.env(['authUser', 'authPassword'], { log: false }).then(({ authUser, authPassword }) => {
    cy.visit(path, {
      auth: { username: authUser, password: authPassword },
    });
  });
});

Cypress.Commands.add('openRegistrationForm', () => {
  cy.visitWithAuth('/');
  cy.contains('button', 'Sign up').click();
  cy.get('.modal-content').should('be.visible');
});

// Type a value (or leave empty) and blur the field so that validation fires.
Cypress.Commands.add('fillAndBlur', { prevSubject: 'element' }, (subject, value) => {
  cy.wrap(subject).clear();
  if (value) {
    cy.wrap(subject).type(value);
  }
  return cy.wrap(subject).blur();
});

// Assert the field is marked invalid: error text + red border.
Cypress.Commands.add('shouldHaveError', { prevSubject: 'element' }, (subject, message) => {
  cy.wrap(subject)
    .should('have.class', 'is-invalid')
    .and('have.css', 'border-color', 'rgb(220, 53, 69)');
  cy.wrap(subject)
    .parent()
    .find('.invalid-feedback')
    .should('be.visible')
    .and('contain.text', message);
  return cy.wrap(subject);
});

Cypress.Commands.add('shouldBeValid', { prevSubject: 'element' }, (subject) => {
  cy.wrap(subject).should('not.have.class', 'is-invalid');
  cy.wrap(subject).parent().find('.invalid-feedback').should('not.exist');
  return cy.wrap(subject);
});

// Log in through the UI with the user from the active config; the session is cached between tests.
Cypress.Commands.add('login', () => {
  cy.env(['userEmail', 'userPassword'], { log: false }).then(({ userEmail, userPassword }) => {
    cy.session(
      [Cypress.config('baseUrl'), userEmail],
      () => {
        cy.visitWithAuth('/');
        cy.contains('button', 'Sign In').click();
        cy.get('#signinEmail').type(userEmail);
        cy.get('#signinPassword').type(userPassword, { log: false });
        cy.contains('.modal-footer button', 'Login').click();
        cy.location('pathname').should('eq', '/panel/garage');
      },
      { cacheAcrossSpecs: true },
    );
  });
});

// Remove every car of the logged-in user so each test starts with an empty garage.
Cypress.Commands.add('deleteAllCars', () => {
  cy.env(['authUser', 'authPassword'], { log: false }).then(({ authUser, authPassword }) => {
    const auth = { username: authUser, password: authPassword };
    cy.request({ url: '/api/cars', auth }).then(({ body }) => {
      body.data.forEach(({ id }) => cy.request({ method: 'DELETE', url: `/api/cars/${id}`, auth }));
    });
  });
});
