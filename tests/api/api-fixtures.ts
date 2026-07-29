import { test as base } from '@playwright/test';


const createRandomEmail = () => `postman.${Date.now()}.${Math.random().toString(36).substring(2, 11)}@example.com`;

export type APIFixtures = {
  clientAuth: {
    accessToken: string;
  };
};

export const test = base.extend<APIFixtures>({
  clientAuth: async ({ request }, use) => {
    const response = await request.post('https://simple-books-api.click/api-clients', {
      headers: {
        'Content-Type': 'application/json',
      },
      data: {
        clientName: 'Postman',
        clientEmail: createRandomEmail(),
      },
    });

    const body = await response.json();
    if (!response.ok() || !body.accessToken) {
      throw new Error(
        `API auth failed: ${response.status()} ${response.statusText} - ${JSON.stringify(body)}`
      );
    }

    await use({ accessToken: body.accessToken });
  },
});
