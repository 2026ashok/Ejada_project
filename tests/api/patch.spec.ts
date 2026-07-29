import { expect } from '@playwright/test';
import { test } from './api-fixtures';

test('PATCH - Update an order', async ({ request, clientAuth }) => {
    const createResponse = await request.post('https://simple-books-api.click/orders', {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${clientAuth.accessToken}`,
        },
        data: {
            bookId: 1,
            customerName: 'John',
        },
    });

    expect(createResponse.status()).toBe(201);

    const createBody = await createResponse.json();

    expect(createBody).toHaveProperty('orderId');

    const orderId = createBody.orderId;

    const patchResponse = await request.patch(`https://simple-books-api.click/orders/${orderId}`, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${clientAuth.accessToken}`,
        },
        data: {
            customerName: 'John peter',
        },
    });

    expect(patchResponse.status()).toBe(204);

});