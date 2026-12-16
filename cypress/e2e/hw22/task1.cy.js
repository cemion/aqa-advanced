const AUDI = { id: 1, title: 'Audi' };
const AUDI_TT = { id: 1, carBrandId: AUDI.id, title: 'TT' };
const BMW = { id: 2, title: 'BMW' };
const BMW_X5 = { id: 8, carBrandId: BMW.id, title: 'X5' };
const BMW_X6 = { id: 9, carBrandId: BMW.id, title: 'X6' };

const newCar = { carBrandId: BMW.id, carModelId: BMW_X5.id, mileage: 100 };

describe('Garage API', () => {
  beforeEach(() => {
    cy.apiLogin();
  });

  describe('Brands and models', () => {
    it('GET /cars/brands returns all car brands', () => {
      cy.apiRequest('GET', '/cars/brands').then(({ status, body }) => {
        expect(status).to.eq(200);
        expect(body.status).to.eq('ok');
        expect(body.data).to.have.length(5);
        expect(body.data.map((brand) => brand.title)).to.deep.eq(['Audi', 'BMW', 'Ford', 'Porsche', 'Fiat']);
        body.data.forEach((brand) => expect(brand).to.have.all.keys('id', 'title', 'logoFilename'));
      });
    });

    it('GET /cars/brands/{id} returns the brand by id', () => {
      cy.apiRequest('GET', `/cars/brands/${BMW.id}`).then(({ status, body }) => {
        expect(status).to.eq(200);
        expect(body.data).to.deep.eq({ ...BMW, logoFilename: 'bmw.png' });
      });
    });

    it('GET /cars/brands/{id} returns 404 for an unknown brand', () => {
      cy.apiRequest('GET', '/cars/brands/999').then(({ status, body }) => {
        expect(status).to.eq(404);
        expect(body).to.deep.eq({ status: 'error', message: 'No car brands found with this id' });
      });
    });

    it('GET /cars/models returns models that belong to existing brands', () => {
      cy.apiRequest('GET', '/cars/models').then(({ status, body }) => {
        expect(status).to.eq(200);
        expect(body.data).to.deep.include(AUDI_TT);
        expect(body.data).to.deep.include(BMW_X5);
        body.data.forEach((model) => expect(model.carBrandId).to.be.within(1, 5));
      });
    });

    it('GET /cars/models/{id} returns the model by id', () => {
      cy.apiRequest('GET', `/cars/models/${AUDI_TT.id}`).then(({ status, body }) => {
        expect(status).to.eq(200);
        expect(body.data).to.deep.eq(AUDI_TT);
      });
    });
  });

  describe('Cars', () => {
    afterEach(() => {
      cy.deleteAllCars();
    });

    it('POST /cars creates a car', () => {
      cy.apiRequest('POST', '/cars', newCar).then(({ status, body }) => {
        expect(status).to.be.oneOf([200, 201]);
        expect(body.status).to.eq('ok');
        expect(body.data).to.include({
          ...newCar,
          initialMileage: newCar.mileage,
          brand: BMW.title,
          model: BMW_X5.title,
          logo: 'bmw.png',
        });
        expect(body.data.id).to.be.a('number');
      });
    });

    it('GET /cars returns the cars of the user', () => {
      cy.apiRequest('POST', '/cars', newCar).then(({ body: created }) => {
        cy.apiRequest('GET', '/cars').then(({ status, body }) => {
          expect(status).to.eq(200);
          expect(body.data.map((car) => car.id)).to.include(created.data.id);
        });
      });
    });

    it('GET /cars/{id} returns the car by id', () => {
      cy.apiRequest('POST', '/cars', newCar).then(({ body: created }) => {
        cy.apiRequest('GET', `/cars/${created.data.id}`).then(({ status, body }) => {
          expect(status).to.eq(200);
          expect(body.data).to.include({ id: created.data.id, ...newCar, brand: BMW.title, model: BMW_X5.title });
        });
      });
    });

    it('PUT /cars/{id} updates the model and mileage of the car', () => {
      const update = { carBrandId: BMW.id, carModelId: BMW_X6.id, mileage: 250 };

      cy.apiRequest('POST', '/cars', newCar).then(({ body: created }) => {
        cy.apiRequest('PUT', `/cars/${created.data.id}`, update).then(({ status, body }) => {
          expect(status).to.eq(200);
          expect(body.data).to.include({
            id: created.data.id,
            ...update,
            initialMileage: newCar.mileage,
            model: BMW_X6.title,
          });
        });
      });
    });

    it('PUT /cars/{id} does not allow to decrease the mileage', () => {
      cy.apiRequest('POST', '/cars', newCar).then(({ body: created }) => {
        cy.apiRequest('PUT', `/cars/${created.data.id}`, { mileage: newCar.mileage - 1 }).then(({ status, body }) => {
          expect(status).to.eq(400);
          expect(body.message).to.eq('New mileage is less then previous entry');
        });
      });
    });

    it('DELETE /cars/{id} removes the car', () => {
      cy.apiRequest('POST', '/cars', newCar).then(({ body: created }) => {
        const { id } = created.data;

        cy.apiRequest('DELETE', `/cars/${id}`).then(({ status, body }) => {
          expect(status).to.eq(200);
          expect(body).to.deep.eq({ status: 'ok', data: { carId: id } });
        });
        cy.apiRequest('GET', `/cars/${id}`).its('status').should('eq', 404);
      });
    });

    it('DELETE /cars/{id} returns 404 for a car that does not exist', () => {
      cy.apiRequest('DELETE', '/cars/1').then(({ status, body }) => {
        expect(status).to.eq(404);
        expect(body).to.deep.eq({ status: 'error', message: 'Car not found' });
      });
    });

    [
      {
        title: 'without mileage',
        car: { carBrandId: AUDI.id, carModelId: AUDI_TT.id },
        status: 400,
        message: 'Mileage is required',
      },
      {
        title: 'with negative mileage',
        car: { ...newCar, mileage: -1 },
        status: 400,
        message: 'Mileage has to be from 0 to 999999',
      },
      {
        title: 'with an unknown brand',
        car: { ...newCar, carBrandId: 999 },
        status: 404,
        message: 'Brand not found',
      },
      {
        title: 'with a model of another brand',
        car: { ...newCar, carModelId: AUDI_TT.id },
        status: 404,
        message: 'Model not found',
      },
    ].forEach(({ title, car, status, message }) => {
      it(`POST /cars rejects a car ${title}`, () => {
        cy.apiRequest('POST', '/cars', car).then((response) => {
          expect(response.status).to.eq(status);
          expect(response.body).to.deep.eq({ status: 'error', message });
        });
      });
    });
  });

  it('GET /cars returns 401 without authentication', () => {
    cy.clearCookies();
    cy.apiRequest('GET', '/cars').then(({ status, body }) => {
      expect(status).to.eq(401);
      expect(body).to.deep.eq({ status: 'error', message: 'Not authenticated' });
    });
  });
});
