import { Page , Locator, expect} from "@playwright/test";

export class CheckoutPage {

    clickcheckout : Locator;
    cvv : Locator;  
    cardname : Locator;
    gocheckout : Locator;
    nameLabel : Locator;
    selectcountry : Locator;
    countrylist : Locator;
    placeorder : Locator;
    thankyou : Locator;
    orderid : Locator;


    constructor( page : Page){
        this.clickcheckout = page.locator('button:has-text("Checkout")')
        this.cvv = page.locator('.small input').first();
        this.cardname = page.locator('.field input.txt').nth(2);
        this.gocheckout = page.locator('[type="submit"]');
        this.nameLabel = page.locator('.user__name label');
        this.selectcountry = page.locator('[placeholder="Select Country"]');
        this.countrylist = page.locator('.ta-results');
        this.placeorder = page.locator('.action__submit');
        this.thankyou = page.locator('.hero-primary');
        this.orderid = page.locator('label.ng-star-inserted');

    }

    async goToCheckout(name: string){
        await this.clickcheckout.click();
        await this.cvv.fill("123");
        await this.cardname.fill(name);
        //await page.locator('.small input').last().fill("rahulshettyacademy");
    
    }

    async selectCountry(countryCode: string, countryName: string){

            await this.selectcountry.pressSequentially(countryCode,{delay :150});
            await this.countrylist.waitFor();
            const coutriescount = await this.countrylist.locator("button").count();
            console.log(coutriescount);
        
            for (let i = 0; i< coutriescount ; i++){
                const selectedcountry = await this.countrylist.locator("button").nth(i).textContent();
                console.log(selectedcountry);
                if (selectedcountry === countryName){    
                    await this.countrylist.locator("button").nth(i).click();
                    break;
                }
            }
            //await page.pause();
            console.log(await this.selectcountry.inputValue());
    }

    async checkoutOrder(){
        await this.placeorder.click();
        await expect (this.thankyou).toHaveText(" Thankyou for the order.");
        return await this.orderid.textContent();
        
    }

}

module.exports = {CheckoutPage};