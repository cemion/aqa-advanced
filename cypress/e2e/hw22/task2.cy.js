import garagePage from '../../pages/GaragePage';
import expensesPage from '../../pages/ExpensesPage';

const car = { brand: 'Audi', model: 'TT', mileage: 100 };
const carName = `${car.brand} ${car.model}`;
const expense = { mileage: 150, liters: 20, totalCost: 50 };

describe('Garage and fuel expenses', () => {
  let createdCarIds;

  const addCar = () => {
    garagePage.addCar(car);
    cy.wait('@createCar').then(({ response }) => {
      expect(response.statusCode).to.be.oneOf([200, 201]);
      createdCarIds.push(response.body.data.id);
    });
  };

  beforeEach(() => {
    createdCarIds = [];
    cy.intercept('POST', '/api/cars').as('createCar');
    cy.login();
    garagePage.visit();
  });

  afterEach(() => {
    cy.wrap(createdCarIds).each((id) => {
      cy.deleteCar(id);
      cy.apiRequest('GET', `/cars/${id}`).its('status').should('eq', 404);
    });
  });

  it('adds a car to the garage', () => {
    addCar();

    garagePage.carItems.should('have.length', 1);
    garagePage.carName(carName).should('be.visible').and('have.text', carName);
    garagePage.carMileageInput(carName).should('have.value', String(car.mileage));
  });

  it('adds a fuel expense to the created car', () => {
    addCar();
    garagePage.openAddFuelExpense(carName);

    expensesPage.carSelect.find('option:selected').should('have.text', carName);
    expensesPage.fillExpense(expense).submit();

    cy.location('pathname').should('eq', '/panel/expenses');
    expensesPage.carDropdown.should('contain.text', carName);
    expensesPage.expenseRows
      .should('have.length', 1)
      .first()
      .should('contain.text', expense.mileage)
      .and('contain.text', `${expense.liters}L`)
      .and('contain.text', `${expense.totalCost}`);
  });
});
