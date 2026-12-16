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

Cypress.Commands.add('fillAndBlur', { prevSubject: 'element' }, (subject, value) => {
  cy.wrap(subject).clear();
  if (value) {
    cy.wrap(subject).type(value);
  }
  return cy.wrap(subject).blur();
});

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

Cypress.Commands.add('apiRequest', (method, url, body) => {
  cy.env(['authUser', 'authPassword'], { log: false }).then(({ authUser, authPassword }) =>
    cy.request({
      method,
      url: `/api${url}`,
      body,
      auth: { username: authUser, password: authPassword },
      failOnStatusCode: false,
    }),
  );
});

Cypress.Commands.add('apiLogin', () => {
  cy.env(['userEmail', 'userPassword'], { log: false }).then(({ userEmail, userPassword }) => {
    cy.apiRequest('POST', '/auth/signin', { email: userEmail, password: userPassword, remember: false })
      .its('status')
      .should('eq', 200);
  });
});

Cypress.Commands.add('deleteCar', (id) => {
  cy.apiRequest('DELETE', `/cars/${id}`).its('status').should('eq', 200);
});

Cypress.Commands.add('deleteAllCars', () => {
  cy.apiRequest('GET', '/cars').then(({ body }) => {
    body.data.forEach(({ id }) => cy.deleteCar(id));
  });
});
