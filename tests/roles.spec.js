const {test} = require ('@playwright/test')

test('practise Getby functions', async ({page}) => {
await page.goto("https://rahulshettyacademy.com/angularpractice/")
await page.getByLabel('Check me out if you Love IceCreams!').check();
await page.getByLabel('Employed').check();
await page.getByPlaceholder('Password').fill("123456");
const gender = await page.getByLabel('Gender');
await gender.selectOption('Female');
await page.getByRole("button", { name: "Submit"}).click();
await page.getByText('Success! The Form has been submitted successfully!.').isVisible();
await page.getByRole("link", {name: 'Shop'}).click();
await page.locator("app-card").filter({hasText : "Nokia Edge"}).getByRole("button").click();

})