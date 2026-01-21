const {test, expect, request} = require ('@playwright/test')
const {APIUtils} = require ('../utils/APIUtils')

const loginPayload = {userEmail: "padariakomal@gmail.com", userPassword: "Admin@123"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "68a961719320a140fe1ca57c"}]};
let response;
const fakePayload = { data: [], message: "No Orders" };

test.beforeAll(async()=> {
    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext,loginPayload);
    response = await apiUtils.createOrder(orderPayload);

})


test ('Intercept API', async({page})=>{
    
    page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    }, response.token);
    
    await page.goto("https://rahulshettyacademy.com/client")

    //intercept api-> Call APi -> Api response -> Mock APi via playwright -> send to browser
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async apiroute => {
            const apiresponse = await page.request.fetch(apiroute.request());
            let body = JSON.stringify(fakePayload);
            apiroute.fulfill(
                {
                    apiresponse,
                    body

                }
            )
        }
    )

    await page.locator('button[routerlink *="myorders"]').click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    //await page.pause();
    console.log(await page.locator('.mt-4').textContent());

    
})