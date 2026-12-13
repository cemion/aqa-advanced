class ExpensesPage {
  get carSelect() {
    return cy.get('#addExpenseCar');
  }

  get dateInput() {
    return cy.get('#addExpenseDate');
  }

  get mileageInput() {
    return cy.get('#addExpenseMileage');
  }

  get litersInput() {
    return cy.get('#addExpenseLiters');
  }

  get totalCostInput() {
    return cy.get('#addExpenseTotalCost');
  }

  get submitButton() {
    return cy.contains('.modal-footer button', 'Add');
  }

  get carDropdown() {
    return cy.get('#carSelectDropdown');
  }

  get expenseRows() {
    return cy.get('.expenses_table tbody tr');
  }

  visit() {
    cy.visitWithAuth('/panel/expenses');
    return this;
  }

  fillExpense({ mileage, liters, totalCost }) {
    this.mileageInput.clear().type(String(mileage));
    this.litersInput.type(String(liters));
    this.totalCostInput.type(String(totalCost));
    return this;
  }

  submit() {
    this.submitButton.click();
    cy.get('.modal-content').should('not.exist');
    return this;
  }
}

export default new ExpensesPage();
