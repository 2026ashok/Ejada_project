import { expect } from '@playwright/test';
import { test } from './api-fixtures';

test('POST - Submit an order', async ({ request, clientAuth }) => {
    const response = await request.post('https://simple-books-api.click/orders', {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${clientAuth.accessToken}`,
        },
        data: {
            bookId: 1,
            customerName: 'John',
        },
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toHaveProperty('orderId');
    expect(body).toHaveProperty('created');
});



