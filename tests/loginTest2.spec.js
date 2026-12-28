const {test,expect} = require('@playwright/test');

test('login scenario using playwright', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    await page.locator('#userEmail').fill('viru8694@gmail.com');
    await page.locator('#userPassword').fill('Test@123');
    await page.locator('#login').click();
    //await page.waitForLoadState('networkidle');

    await page.locator('.card-body b').first().waitFor();
     const allCardTitles = await page.locator('.card-body b').allTextContents();
     console.log(allCardTitles);
     expect(allCardTitles).toContain('ADIDAS ORIGINAL');

    //console.log(await page.locator('.card-body b').first().textContent());

}
);