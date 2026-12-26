import { faker } from '@faker-js/faker';

export const uniqueSuffix = () =>
  `${Date.now()}${faker.string.alphanumeric(4)}`;
