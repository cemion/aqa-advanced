const fakeUser = { name: 'Polar', lastName: 'Bear' };

describe('Profile page', () => {
  beforeEach(() => {
    cy.login();
  });

  it('shows the name substituted in the profile API response', () => {
    cy.intercept('GET', '/api/users/profile', (req) => {
      req.continue((res) => {
        res.body.data.name = fakeUser.name;
        res.body.data.lastName = fakeUser.lastName;
      });
    }).as('getProfile');

    cy.apiRequest('GET', '/users/profile').its('body.data').as('realProfile');

    cy.visitWithAuth('/panel/garage');
    cy.contains('.sidebar_btn', 'Profile').click();

    cy.wait('@getProfile').its('response.body.data').should('include', fakeUser);
    cy.location('pathname').should('eq', '/panel/profile');

    cy.get('@realProfile').then((real) => {
      cy.get('.profile_name')
        .should('be.visible')
        .and('have.text', `${fakeUser.name} ${fakeUser.lastName}`)
        .and('not.contain.text', real.name);
    });
  });
});
