const {test, expect} = require('@playwright/test');

test('E2E scenario for Ecommerce app', async ({browser}) =>
{
   const context =  await browser.newContext();
   const page = await context.newPage();
   const username = "viru8694@gmail.com";
   const password ="Test@123";
   const productName ="ZARA COAT 3";
   const products = page.locator(".card-body");

   await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   await page.locator('#userEmail').fill(username);
    await page.locator('#userPassword').fill(password);
    await page.locator('#login').click();

    await page.locator('.card-body b').first().waitFor();
    const tottalCount = await products.count();
    for(let i=0;i<tottalCount;i++)
    {
      if(await products.nth(i).locator("b").textContent() === productName)
      {
         await products.nth(i).locator("text= Add To Cart").click();
         break;
      }
    }
   // await page.pause();
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
}
);