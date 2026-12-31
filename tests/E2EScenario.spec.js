const {test, expect} = require('@playwright/test');

test('E2E scenario for Ecommerce app', async ({browser}) =>
{
   const context =  await browser.newContext();
   const page = await context.newPage();
   const nameOnCard="Virendra";
   const username = "viru8694@gmail.com";
   const password ="Test@123";
   const productName ="ZARA COAT 3";
   const products = page.locator(".card-body");

   const creditCardNumber = "4040 9931 9292 2294";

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
   
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();

    await page.locator("text=Personal Information ").waitFor();
    await page.locator(".row input").first().fill("");
    await page.locator(".row input").first().fill(creditCardNumber);
    await page.locator("select[class*='ddl']").first().selectOption({ label: "07" });
    await page.locator("select[class*='ddl']").last().selectOption({ label: "20" });
    await page.locator("input[class*='txt']").nth(1).fill("123");
    await page.locator("input[class*='txt']").nth(2).fill(nameOnCard);

    await page.locator("[placeholder*='Country']").pressSequentially("Ind", { delay: 100});
    const dropdown = page.locator("section[class*='ta-results']");
    await dropdown.waitFor();
    const dropdownCount = await dropdown.locator("button").count();

    for(let i=0;i<dropdownCount;i++)
    {
      const text = await dropdown.locator("span").nth(i).textContent();
      console.log(text);
      if(text.trim() ==="India")
      {
         await dropdown.locator("span").nth(i).click();
         break;
      }
    }
   await expect(page.locator(".user__name label[type='text']").first()).toHaveText(username);
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderID);

    await page.locator("button[routerlink*='myorders']").waitFor();
    await page.locator("button[routerlink*='myorders']").click();

    await page.locator(".container h1").waitFor();

    const rows = page.locator(".table tbody tr");
    const orderCount = await rows.count();
    for(let i=0;i<orderCount;i++)
    {
      const orderIDDetails = await rows.nth(i).locator("th").textContent();
      if(orderID.includes(orderIDDetails))
      {
         await rows.nth(i).locator("button").first().click();
         break;
      }
    }
    await page.locator(".email-title").waitFor();
    const actualOrderID = await page.locator(".col-text").textContent();
    expect(orderID.includes(actualOrderID)).toBeTruthy();



   await page.pause();





}
);