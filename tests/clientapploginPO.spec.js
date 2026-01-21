const {test, expect} = require ('@playwright/test');
const { POManager } = require('../pageobjects/POManager');
const dataSet = JSON.parse(JSON.stringify(require('../utils/orderTestData.json')));

test ('Client app login', async({page})=>{
    
 
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.doLogin(dataSet.email,dataSet.password);

    const dashBoard = poManager.getDashboardPage();
    await dashBoard.searchProducts(dataSet.product);
    await dashBoard.gotoCart(dataSet.product);

    const checkOut = poManager.getCheckoutPage();
    await checkOut.goToCheckout(dataSet.email);
    await checkOut.selectCountry(dataSet.countryCode,dataSet.countryName);
    const order = await checkOut.checkoutOrder();
    console.log(order);

    const orderdetail = poManager.getOrderPage();
    await orderdetail.goToOrder();
    await orderdetail.viewOrder(order);
    expect (order.includes(await orderdetail.getOrderId())).toBeTruthy();
    


    
})