import garagePage from '../pages/GaragePage';
import expensesPage from '../pages/ExpensesPage';

const car = { brand: 'Audi', model: 'TT', mileage: 100 };
const carName = `${car.brand} ${car.model}`;
const expense = { mileage: 150, liters: 20, totalCost: 50 };

describe('Garage and fuel expenses', () => {
  beforeEach(() => {
    cy.login();
    cy.deleteAllCars();
    garagePage.visit();
  });

  it('adds a car to the garage', () => {
    garagePage.addCar(car);

    garagePage.carItems.should('have.length', 1);
    garagePage.carName(carName).should('be.visible').and('have.text', carName);
    garagePage.carMileageInput(carName).should('have.value', String(car.mileage));
  });

  it('adds a fuel expense to the created car', () => {
    garagePage.addCar(car);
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
