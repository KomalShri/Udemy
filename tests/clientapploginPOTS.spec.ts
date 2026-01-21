
import { POManager } from '../pageobject_ts/POManager';
import { test, expect } from '@playwright/test';
import orderTestData from '../utils/orderTestData.json';

test ('Client app login', async({page})=>{
    
 
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.doLogin(orderTestData.email,orderTestData.password);

    const dashBoard = poManager.getDashboardPage();
    await dashBoard.searchProducts(orderTestData.product);
    await dashBoard.gotoCart();

    const checkOut = poManager.getCheckoutPage();
    await checkOut.goToCheckout(orderTestData.email);
    await checkOut.selectCountry(orderTestData.countryCode,orderTestData.countryName);
    let order: any;
    order = await checkOut.checkoutOrder();
    console.log(order);

    const orderdetail = poManager.getOrderPage();
    await orderdetail.goToOrder();
    await orderdetail.viewOrder(order);
    expect (order.includes(await orderdetail.getOrderId())).toBeTruthy();
    


    
})