import { expect } from '@playwright/test';
import { test } from './api-fixtures';

test('GET - a single book', async ({ request, clientAuth }) => {
    const response = await request.get('https://simple-books-api.click/books/1', {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${clientAuth.accessToken}`,
        },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toHaveProperty('id', 1);
    expect(body).toHaveProperty('name');
    expect(body).toHaveProperty('price');
    expect(body).toHaveProperty('author');
});
