const {test, expect} = require('@playwright/test')

test.only('Browser context test', async ({browser}) =>  
{
//playwright code
// async is used so we can use await. await is used as javascript is asynchronous
const context = await browser.newContext();
const page = await context.newPage();
const username = page.locator('#username');
const signIn = page.locator('#signInBtn');

await page.route('**/*.{jpg,jpeg,png}', routerequests => routerequests.abort());
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await username.fill("rahulshetty");
await page.locator("[type ='password']").fill("learning");
await signIn.click();
//log all urls hit
await page.on("request", request => console.log(request.url()));
await page.on("response", response => console.log(response.url(), response.status()));
console.log( await page.locator("[style *= 'block']").textContent());
await expect(page.locator("[style *= 'block']")).toContainText("Incorrect");
await username.fill("");
await username.fill("rahulshettyacademy");
await signIn.click();
await expect(page.locator('.navbar-brand').first()).toContainText("ProtoCommerce");
console.log(await page.locator(".card-body a").first().textContent());
console.log(await page.locator(".card-body a").nth(1).textContent());
console.log(await page.locator('.card-body a').last().textContent());

});

test.skip ('Page  test', async ({page}) =>  
{
await page.goto("https://www.google.com/");
// get title
console.log(await page.title());
await expect(page).toHaveTitle("Google"); 

});

test('Client app login', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.locator('#userEmail').fill("padariakomal@gmail.com")
    await page.locator('#userPassword').fill("Admin@123")
    await page.locator('[value="Login"]').click();

    //get titles
    await page.locator('.card-body b').first().waitFor();
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles)

})

test('Child window handling', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const docLink = await page.locator("[href *='request']");

    const [newPage] = await Promise.all([
         context.waitForEvent('page'),
         await docLink.click()
    ]);
   
    const email = await newPage.locator('.red a').textContent();
    const name = email.split('@')[1];
    console.log(name)

    await page.locator('#username').fill(name);
    console.log(await page.locator('#username').inputValue())
    await page.pause();

    // const newPage = await context.waitForEvent('page')
    // const email = await newPage.locator('.red a').textContent();
    // console.log(email)



})