class GaragePage {
  get addCarButton() {
    return cy.contains('.panel-page_heading button', 'Add car');
  }

  get brandSelect() {
    return cy.get('#addCarBrand');
  }

  get modelSelect() {
    return cy.get('#addCarModel');
  }

  get mileageInput() {
    return cy.get('#addCarMileage');
  }

  get submitAddCarButton() {
    return cy.contains('.modal-footer button', 'Add');
  }

  get carItems() {
    return cy.get('.car-list .car-item');
  }

  visit() {
    cy.visitWithAuth('/panel/garage');
    return this;
  }

  addCar({ brand, model, mileage }) {
    this.addCarButton.click();
    this.brandSelect.select(brand);
    this.modelSelect.select(model);
    this.mileageInput.type(String(mileage));
    this.submitAddCarButton.click();
    cy.get('.modal-content').should('not.exist');
    return this;
  }

  carItem(name) {
    return cy.contains('.car-list .car-item', name);
  }

  carName(name) {
    return this.carItem(name).find('.car_name');
  }

  carMileageInput(name) {
    return this.carItem(name).find('.update-mileage-form input');
  }

  openAddFuelExpense(name) {
    this.carItem(name).find('.car_add-expense').click();
    return this;
  }
}

export default new GaragePage();
