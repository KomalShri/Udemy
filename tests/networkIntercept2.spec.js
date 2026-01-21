const {test, expect} = require('@playwright/test');

test ('Security validation via API intercept', async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/client")
    const name = "Komal";
    const email = "padariakomal@gmail.com";
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill("Admin@123")
    await page.locator('[value="Login"]').click();
    await page.locator('button[routerlink *="myorders"]').click();

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        apirequest => apirequest.continue({url : "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=9bd47ae23c1058ff72e6d4a0"})
    )
    await page.locator('button:has-text("View")').first().click();
    await expect (page.getByText("You are not authorize to view this order")).toBeVisible();

})