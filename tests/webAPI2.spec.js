const {test, expect} = require ('@playwright/test');

let webContext;
test.beforeAll(async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('#userEmail').fill("padariakomal@gmail.com");
    await page.locator('#userPassword').fill("Admin@123")
    await page.locator('[value="Login"]').click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path : "state.json"});
    webContext  = await browser.newContext({storageState : 'state.json'});

});

test('Get Titles', async()=>{
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client")
    const name = "Komal";
    const email = "padariakomal@gmail.com";
 
    //get titles
    await page.locator('.card-body b').first().waitFor();  // wait to load atelast one card so then we can get all titles
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles);    
})

test ('Add item to Cart', async () => {
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client")

    await page.locator('.card-body b').first().waitFor();  // wait to load atelast one card so then we can get all titles
    const titles = await page.locator('.card-body');
    console.log(titles)
    const count = await titles.count();
    console.log(count);
    const buyproduct = "ADIDAS ORIGINAL";
    //find product and add product to cart
    await page.pause();
    for(let i=0; i <= count; i++){
        if (await titles.nth(i).locator('b').textContent() === buyproduct){
            await titles.nth(i).getByText('Add To Cart').click();
            break;

        }
    }
 
    await page.locator('[routerlink *="cart"]').click();
    await page.locator('.cartSection').first().waitFor();
    expect(await page.locator(':text("ADIDAS ORIGINAL")').isVisible()).toBeTruthy();
    
})