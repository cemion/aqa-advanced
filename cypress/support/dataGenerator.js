import { faker } from '@faker-js/faker';

const LATIN_NAME = /^[A-Za-z]{2,20}$/;

const latinName = (generate) => {
  for (let i = 0; i < 20; i += 1) {
    const value = generate();
    if (LATIN_NAME.test(value)) {
      return value;
    }
  }
  return faker.string.alpha({ length: { min: 2, max: 20 } });
};

export const generateName = () => latinName(() => faker.person.firstName());

export const generateLastName = () => latinName(() => faker.person.lastName());

export const generateEmail = () =>
  `aqa.registration+${Date.now()}${faker.string.alphanumeric({ length: 5, casing: 'lower' })}@test.com`;

export const generatePassword = ({ min = 8, max = 15 } = {}) => {
  const length = faker.number.int({ min, max });
  const chars = [
    faker.string.alpha({ length: 1, casing: 'upper' }),
    faker.string.alpha({ length: 1, casing: 'lower' }),
    faker.string.numeric(1),
    faker.string.alphanumeric(length - 3),
  ].join('');
  return faker.helpers.shuffle(chars.split('')).join('');
};

export const generateOtherPassword = (password) => {
  let other = generatePassword();
  while (other === password) {
    other = generatePassword();
  }
  return other;
};

export const generateUser = () => ({
  name: generateName(),
  lastName: generateLastName(),
  email: generateEmail(),
  password: generatePassword(),
});
