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

test('UI Controls', async ({browser})=>
{
   const context = await browser.newContext();
   const page = await context.newPage();
   const dropdown = page.locator('select.form-control');
   const documentLink = page.locator("[href*='documents-request']");


   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   await dropdown.selectOption('consult');
   await page.locator('.radiotextsty').last().click();
   await page.locator('#okayBtn').click();
   console.log(await page.locator('.radiotextsty').last().isChecked());
   await expect(page.locator('.radiotextsty').last()).toBeChecked();
   await page.locator("#terms").click();
   await expect(page.locator("#terms")).toBeChecked();
   await page.locator("#terms").uncheck();
   expect(await page.locator("#terms").isChecked()).toBeFalsy();

   await expect(documentLink).toHaveAttribute("class","blinkingText");

   //await page.pause();


});

test.only('child window handle', async ({browser})=>
{
   const context = await browser.newContext();
   const page = await context.newPage();
   const documentLink = page.locator("[href*='documents-request']");
   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

   const [newPage] = await Promise.all(
      [
         context.waitForEvent('page'), 
         documentLink.click(),
      ]
   )
   
    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@"); 
    const domain =  arrayText[1].split(" ") [0]  


    await page.bringToFront();
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
    await page.pause();


});

