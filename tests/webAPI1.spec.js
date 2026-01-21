const {test, expect, request} = require ('@playwright/test')
const {APIUtils} = require ('../utils/APIUtils')

const loginPayload = {userEmail: "padariakomal@gmail.com", userPassword: "Admin@123"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "68a961719320a140fe1ca57c"}]};
let response;

test.beforeAll(async()=> {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext,loginPayload);
    response = await apiUtils.createOrder(orderPayload);

})


test ('Place Order', async({page})=>{
    
    page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    }, response.token);
    
    await page.goto("https://rahulshettyacademy.com/client")

    await page.locator('button[routerlink *="myorders"]').click();
    await page.locator('tbody').waitFor();
    const rows = await page.locator('tbody tr');
    let pid;

    for(let j =0; j<await rows.count(); j++){
        pid = await rows.nth(j).locator("th").textContent();
        console.log(pid);
        if(response.orderid.includes(pid)){
            await rows.nth(j).locator('.btn-primary').click();
            //await rows.nth(j).locator('button'.first().click();
            break;
        }
    }
    
    await expect (page.locator('.-main')).toContainText(pid);
    const orderdetailid = await page.locator('.-main').textContent();
    await page.pause();
    await expect (response.orderid.includes(orderdetailid)).toBeTruthy();

    
})