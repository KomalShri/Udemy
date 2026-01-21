import { Page , Locator } from "@playwright/test";
export class DashboardPage {
    
        products : Locator;
        productname : Locator;
        cart : Locator;
        cartsection : Locator;
  

    constructor(page : Page){
        this.products = page.locator('.card-body');
        this.productname = page.locator('.card-body b')
        this.cart = page.locator('[routerlink *="cart"]');
        this.cartsection = page.locator('.cartSection');

    }

    async searchProducts(productName : string){
        await this.products.first().waitFor();
        const count = await this.productname.count();
        //find product and add product to cart
    
        for(let i=0; i <= count ; i++){
            if (await this.productname.nth(i).textContent() === productName){
                await this.products.nth(i).getByText('Add To Cart').click();
                break;

            }
        }
    }

    async gotoCart(){
        await this.cart.click();
        //await this.cartsection.first().waitFor();
        //expect(await page.locator(":text('"+productName+"')").isVisible()).toBeTruthy();
    }

}
module.exports = {DashboardPage};