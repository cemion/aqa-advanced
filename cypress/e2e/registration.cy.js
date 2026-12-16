import { faker } from '@faker-js/faker';
import { generateEmail, generateOtherPassword, generatePassword, generateUser } from '../support/dataGenerator';

const selectors = {
  modalTitle: '.modal-title',
  name: '#signupName',
  lastName: '#signupLastName',
  email: '#signupEmail',
  password: '#signupPassword',
  repeatPassword: '#signupRepeatPassword',
  registerButton: '.modal-footer .btn-primary',
};

const MESSAGES = {
  name: {
    required: 'Name required',
    invalid: 'Name is invalid',
    length: 'Name has to be from 2 to 20 characters long',
  },
  lastName: {
    required: 'Last name required',
    invalid: 'Last name is invalid',
    length: 'Last name has to be from 2 to 20 characters long',
  },
  email: {
    required: 'Email required',
    invalid: 'Email is incorrect',
  },
  password: {
    required: 'Password required',
    invalid:
      'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter',
  },
  repeatPassword: {
    required: 'Re-enter password required',
    mismatch: 'Passwords do not match',
  },
};

const fillForm = ({ name, lastName, email, password, repeatPassword }) => {
  cy.get(selectors.name).fillAndBlur(name);
  cy.get(selectors.lastName).fillAndBlur(lastName);
  cy.get(selectors.email).fillAndBlur(email);
  cy.get(selectors.password).fillAndBlur(password);
  cy.get(selectors.repeatPassword).fillAndBlur(repeatPassword);
};

describe('Registration', () => {
  let user;

  beforeEach(() => {
    user = generateUser();
    cy.openRegistrationForm();
  });

  it('shows the Registration form with all elements', () => {
    cy.get(selectors.modalTitle).should('have.text', 'Registration');
    [selectors.name, selectors.lastName, selectors.email, selectors.password, selectors.repeatPassword].forEach(
      (field) => cy.get(field).should('be.visible').and('have.value', ''),
    );
    cy.get(selectors.registerButton).should('be.visible').and('have.text', 'Register').and('be.disabled');
  });

  describe('Field "Name"', () => {
    it('shows an error for an empty field', () => {
      cy.get(selectors.name).fillAndBlur('').shouldHaveError(MESSAGES.name.required);
    });

    ['John1', 'Джон', 'Jo-hn', 'J@hn', 'Jo hn'].forEach((value) => {
      it(`shows an error for wrong data: "${value}"`, () => {
        cy.get(selectors.name).fillAndBlur(value).shouldHaveError(MESSAGES.name.invalid);
      });
    });

    [
      { title: '1 character', value: 'J' },
      { title: '21 characters', value: 'A'.repeat(21) },
    ].forEach(({ title, value }) => {
      it(`shows an error for wrong length: ${title}`, () => {
        cy.get(selectors.name).fillAndBlur(value).shouldHaveError(MESSAGES.name.length);
      });
    });

    [
      { title: 'min length (2)', value: faker.string.alpha(2) },
      { title: 'max length (20)', value: faker.string.alpha(20) },
      { title: 'leading/trailing spaces are trimmed', value: '  John  ' },
    ].forEach(({ title, value }) => {
      it(`accepts valid value: ${title}`, () => {
        cy.get(selectors.name).fillAndBlur(value).shouldBeValid();
      });
    });
  });

  describe('Field "Last name"', () => {
    it('shows an error for an empty field', () => {
      cy.get(selectors.lastName).fillAndBlur('').shouldHaveError(MESSAGES.lastName.required);
    });

    ['Doe1', 'Доу', 'D_oe', 'Do e'].forEach((value) => {
      it(`shows an error for wrong data: "${value}"`, () => {
        cy.get(selectors.lastName).fillAndBlur(value).shouldHaveError(MESSAGES.lastName.invalid);
      });
    });

    [
      { title: '1 character', value: 'D' },
      { title: '21 characters', value: 'B'.repeat(21) },
    ].forEach(({ title, value }) => {
      it(`shows an error for wrong length: ${title}`, () => {
        cy.get(selectors.lastName).fillAndBlur(value).shouldHaveError(MESSAGES.lastName.length);
      });
    });

    [
      { title: 'min length (2)', value: faker.string.alpha(2) },
      { title: 'max length (20)', value: faker.string.alpha(20) },
      { title: 'leading/trailing spaces are trimmed', value: '  Doe  ' },
    ].forEach(({ title, value }) => {
      it(`accepts valid value: ${title}`, () => {
        cy.get(selectors.lastName).fillAndBlur(value).shouldBeValid();
      });
    });
  });

  describe('Field "Email"', () => {
    it('shows an error for an empty field', () => {
      cy.get(selectors.email).fillAndBlur('').shouldHaveError(MESSAGES.email.required);
    });

    ['plainaddress', 'user@', '@test.com', 'user@test', 'user test@test.com', 'user@@test.com'].forEach((value) => {
      it(`shows an error for wrong data: "${value}"`, () => {
        cy.get(selectors.email).fillAndBlur(value).shouldHaveError(MESSAGES.email.invalid);
      });
    });

    it('accepts a valid email', () => {
      cy.get(selectors.email).fillAndBlur(generateEmail()).shouldBeValid();
    });
  });

  describe('Field "Password"', () => {
    it('shows an error for an empty field', () => {
      cy.get(selectors.password).fillAndBlur('').shouldHaveError(MESSAGES.password.required);
    });

    [
      { title: 'too short (7)', value: 'Qwerty1' },
      { title: 'too long (16)', value: 'Qwerty1234567890' },
      { title: 'no integer', value: 'Qwertyuiop' },
      { title: 'no capital letter', value: 'qwerty123' },
      { title: 'no small letter', value: 'QWERTY123' },
    ].forEach(({ title, value }) => {
      it(`shows an error for wrong data: ${title}`, () => {
        cy.get(selectors.password).fillAndBlur(value).shouldHaveError(MESSAGES.password.invalid);
      });
    });

    [
      { title: 'min length (8)', value: generatePassword({ min: 8, max: 8 }) },
      { title: 'max length (15)', value: generatePassword({ min: 15, max: 15 }) },
    ].forEach(({ title, value }) => {
      it(`accepts valid value: ${title}`, () => {
        cy.get(selectors.password).fillAndBlur(value).shouldBeValid();
      });
    });
  });

  describe('Field "Re-enter password"', () => {
    it('shows an error for an empty field', () => {
      cy.get(selectors.password).fillAndBlur(user.password);
      cy.get(selectors.repeatPassword).fillAndBlur('').shouldHaveError(MESSAGES.repeatPassword.required);
    });

    it('shows an error when passwords do not match', () => {
      cy.get(selectors.password).fillAndBlur(user.password);
      cy.get(selectors.repeatPassword).fillAndBlur(generateOtherPassword(user.password)).shouldHaveError(MESSAGES.repeatPassword.mismatch);
    });

    it('accepts the same password', () => {
      cy.get(selectors.password).fillAndBlur(user.password);
      cy.get(selectors.repeatPassword).fillAndBlur(user.password).shouldBeValid();
    });
  });

  describe('Button "Register"', () => {
    it('is disabled when the form is empty', () => {
      cy.get(selectors.registerButton).should('be.disabled');
    });

    it('is disabled when one of the fields is incorrect', () => {
      fillForm({ ...user, email: 'wrong-email', repeatPassword: user.password });
      cy.get(selectors.registerButton).should('be.disabled');
    });

    it('is disabled when passwords do not match', () => {
      fillForm({ ...user, repeatPassword: generateOtherPassword(user.password) });
      cy.get(selectors.registerButton).should('be.disabled');
    });

    it('is enabled when all data is correct', () => {
      fillForm({ ...user, repeatPassword: user.password });
      cy.get(selectors.registerButton).should('be.enabled');
    });
  });

  describe('Successful registration', () => {
    it('creates a new user and redirects to the garage', () => {
      cy.intercept('POST', '/api/auth/signup').as('signup');

      fillForm({ ...user, repeatPassword: user.password });
      cy.get(selectors.registerButton).should('be.enabled').click();

      cy.wait('@signup').then(({ request, response }) => {
        expect(response.statusCode).to.eq(201);
        expect(request.body).to.include({ name: user.name, lastName: user.lastName, email: user.email });
        expect(response.body.status).to.eq('ok');
      });

      cy.url().should('include', '/panel/garage');
      cy.get('.modal-content').should('not.exist');
      cy.get('#userNavDropdown').should('be.visible');

      cy.request('GET', '/api/users/profile').then(({ body }) => {
        expect(body.data).to.include({ name: user.name, lastName: user.lastName });
      });
    });

    it('trims spaces in Name and Last name before saving', () => {
      cy.intercept('POST', '/api/auth/signup').as('signup');

      fillForm({
        ...user,
        name: `  ${user.name}  `,
        lastName: `  ${user.lastName}  `,
        repeatPassword: user.password,
      });
      cy.get(selectors.registerButton).should('be.enabled').click();

      cy.wait('@signup').its('response.statusCode').should('eq', 201);
      cy.request('GET', '/api/users/profile').then(({ body }) => {
        expect(body.data).to.include({ name: user.name, lastName: user.lastName });
      });
    });

    it('does not allow registering with an already existing email', () => {
      cy.request('POST', '/api/auth/signup', { ...user, repeatPassword: user.password });
      cy.clearCookies();
      cy.openRegistrationForm();

      cy.intercept('POST', '/api/auth/signup').as('signup');
      fillForm({ ...user, repeatPassword: user.password });
      cy.get(selectors.registerButton).click();

      cy.wait('@signup').its('response.statusCode').should('eq', 400);
      cy.get('.modal-body .alert-danger').should('contain.text', 'User already exists');
    });
  });
});
