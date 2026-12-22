import { expect, test, vi } from 'vitest';
vi.hoisted(() => {
  process.env.JWT_KEY = 'function-test-signing-secret';
});
vi.mock('../models/index.js', () => ({
  default: {
    products: {
      findAll: vi.fn().mockResolvedValue([{ id: 1, name: 'Lavender' }]),
    },
    productCategories: {},
    users: {},
    roles: {},
    orders: {},
    orderItems: {},
    shippingData: {},
  },
}));
import { handler } from './functions/api.mjs';
const event = (path) => ({
  httpMethod: 'GET',
  path,
  headers: { host: 'oylo.netlify.app' },
  queryStringParameters: {},
  requestContext: { identity: { sourceIp: '127.0.0.1' } },
  body: null,
  isBase64Encoded: false,
});
test('the Netlify adapter serves the public API as JSON', async () => {
  const response = await handler(event('/api/products'), {});
  expect(response.statusCode).toBe(200);
  expect(JSON.parse(response.body)).toEqual([{ id: 1, name: 'Lavender' }]);
});
test('the Netlify adapter preserves authorization', async () => {
  const response = await handler(event('/api/users'), {});
  expect(response.statusCode).toBe(401);
});
