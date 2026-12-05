describe('Qauto home page: header and footer elements', () => {
  beforeEach(() => {
    cy.visit('/', {
      auth: {
        username: 'guest',
        password: 'welcome2qauto',
      },
    });
  });

  context('Header', () => {
    beforeEach(() => {
      cy.get('header.header').as('header').should('be.visible');
    });

    it('should display the logo link to the home page', () => {
      cy.get('@header')
        .find('a.header_logo')
        .should('be.visible')
        .and('have.attr', 'href', '/');
    });

    it('should display the "Home" link', () => {
      cy.get('@header').within(() => {
        cy.contains('a.header-link', 'Home')
          .should('be.visible')
          .and('have.attr', 'href', '/');
      });
    });

    it('should display the "About" button', () => {
      cy.get('@header').within(() => {
        cy.contains('button.header-link', 'About').should('be.visible');
      });
    });

    it('should display the "Contacts" button', () => {
      cy.get('@header').within(() => {
        cy.contains('button.header-link', 'Contacts').should('be.visible');
      });
    });

    it('should display the "Guest log in" button', () => {
      cy.get('@header').within(() => {
        cy.contains('button.header-link.-guest', 'Guest log in').should('be.visible');
      });
    });

    it('should display the "Sign In" button', () => {
      cy.get('@header').within(() => {
        cy.contains('button.header_signin', 'Sign In').should('be.visible');
      });
    });
  });

  context('Footer', () => {
    const socials = [
      { name: 'Facebook', icon: 'icon-facebook', href: 'https://www.facebook.com/Hillel.IT.School' },
      { name: 'Telegram', icon: 'icon-telegram', href: 'https://t.me/ithillel_kyiv' },
      { name: 'YouTube', icon: 'icon-youtube', href: 'https://www.youtube.com/user/HillelITSchool?sub_confirmation=1' },
      { name: 'Instagram', icon: 'icon-instagram', href: 'https://www.instagram.com/hillel_itschool/' },
      { name: 'LinkedIn', icon: 'icon-linkedin', href: 'https://www.linkedin.com/school/ithillel/' },
    ];

    beforeEach(() => {
      cy.get('#contactsSection').as('contacts').scrollIntoView();
    });

    it('should display all 5 social media links', () => {
      cy.get('@contacts').find('.socials_link').should('have.length', socials.length);
    });

    socials.forEach(({ name, icon, href }) => {
      it(`should display the ${name} link`, () => {
        cy.get('@contacts')
          .find(`.socials_link .${icon}`)
          .should('be.visible')
          .parent('a')
          .should('have.attr', 'href', href)
          .and('have.attr', 'target', '_blank');
      });
    });

    it('should display the "ithillel.ua" link', () => {
      cy.get('@contacts').within(() => {
        cy.contains('a.contacts_link', 'ithillel.ua')
          .should('be.visible')
          .and('have.attr', 'href', 'https://ithillel.ua');
      });
    });

    it('should display the "support@ithillel.ua" email link', () => {
      cy.get('@contacts').within(() => {
        cy.contains('a.contacts_link', 'support@ithillel.ua')
          .should('be.visible')
          .and('have.attr', 'href')
          .and('match', /^mailto:/);
      });
    });

    it('should display the footer logo link to the home page', () => {
      cy.get('footer.footer')
        .scrollIntoView()
        .find('a.footer_logo')
        .should('be.visible')
        .and('have.attr', 'href', '/');
    });
  });
});
