
const { test, expect } = require('@playwright/test');

test('CRUD User API Validation', async ({ request }) => {

    let userId;

    // CREATE

    const createResponse = await request.post(
        'https://reqres.in/api/users',
        {
            data: {
                name: 'Sameer',
                job: 'QA Automation Engineer'
            }
        }
    );

    expect(createResponse.status()).toBe(201);

    const createBody =
        await createResponse.json();

    userId = createBody.id;

    console.log("Created User ID :", userId);

    // GET

    const getResponse = await request.get(
        `https://reqres.in/api/users/${userId}`
    );

    if (getResponse.status() === 200) {

        const getBody =
            await getResponse.json();

        console.log(getBody);
    }

    // UPDATE

    const updateResponse =
        await request.put(
            `https://reqres.in/api/users/${userId}`,
            {
                data: {
                    name: 'Mohideen Sameer',
                    job: 'Senior SDET'
                }
            }
        );

    expect(updateResponse.status()).toBe(200);

    const updateBody =
        await updateResponse.json();

    expect(updateBody.name)
        .toBe('Mohideen Sameer');

    console.log(updateBody);
});