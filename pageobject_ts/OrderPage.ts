import { Page, Locator} from "@playwright/test";

export class OrderPage {

    rows : Locator;
    order : Locator;
    orderlink : Locator
    ordertable : Locator;
    orderdetailID : Locator;


    constructor(page : Page){
        this.rows = page.locator('tbody tr');
        this.order = page.locator('label.ng-star-inserted');
        this.orderlink = page.locator('button[routerlink *="myorders"]');
        this.ordertable = page.locator('tbody');
        this.orderdetailID = page.locator('.-main');
    }

    async goToOrder(){
        const orderid = await this.order.textContent();
        await this.orderlink.click();
        return orderid;

    }
    
    async viewOrder(ordersid: any){

            await this.ordertable.waitFor();
            for(let j =0; j<await this.rows.count(); j++){
                let pid : any;
                pid= await this.rows.nth(j).locator("th").textContent();
                if(ordersid.includes(pid)){
                    await this.rows.nth(j).locator('.btn-primary').click();
                    break;
                }
            }

    }

    async getOrderId(){
        return await this.orderdetailID.textContent();
    }
}
module.exports = {OrderPage};