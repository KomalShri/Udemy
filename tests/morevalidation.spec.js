const {test, expect} = require ("@playwright/test");

test('Checking different components', async({page})=> {
   // await page.goto("https://www.google.com/")
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    // await page.goBack()
    // await page.goForward()

    await expect (page.locator('#displayed-text')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect (page.locator('#displayed-text')).toBeHidden();

    await page.locator('#mousehover').hover();
    await page.getByText("Top").click();
    
    const iframeswitch = await page.frameLocator("#courses-iframe");
    await iframeswitch.getByRole("link", {name : "All-Access"}).first().click();

    const subscriber = iframeswitch.locator('.grid  .text-center');
    console.log("Happy customers : " +await subscriber.first().locator('.text-foreground').textContent());

})

test ('Checking screenshots', async({page})=> {
   
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    await expect (page.locator('#displayed-text')).toBeVisible();
    await page.locator('fieldset').filter({ hasText: 'Element Displayed Example' }).last().screenshot({path : "Partialscreenshot.png"});
    await page.locator('#hide-textbox').click();
    await page.screenshot({path : 'screenthot.png'});
    await expect (page.locator('#displayed-text')).toBeHidden();

})

test.only('Checking visual comparision', async({page})=> {
   
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    expect (await page.screenshot()).toMatchSnapshot('landing.png');


})