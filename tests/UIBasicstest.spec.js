const {test, expect} = require('@playwright/test');


test('Browser playwright test', async ({browser}) =>
{
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto('https://google.com/');
   console.log(await page.title());
   await expect(page).toHaveTitle("Google");
});

test('page playwright test', async ({page}) =>
{
   await page.goto('https://playwright.dev/');
   console.log(await page.title());
   
});

test('Browser Context playwright test', async ({browser}) =>
{
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   console.log(await page.title());
   
});

