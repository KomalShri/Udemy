import { Page, Locator } from "@playwright/test";

export class LoginPage {

    page : Page;
    username : Locator;
    password : Locator;
    loginBtn : Locator;

    constructor(page : Page){
        this.page = page;
        this.username = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.loginBtn = page.locator('[value="Login"]');
    }

    async doLogin(email:string,password:string){
        await  this.username.fill(email);
        await this.password.fill(password)
        await this.loginBtn.click();
    }

    async goTo(){
        await this.page.goto("https://rahulshettyacademy.com/client")
    }
}

module.exports = {LoginPage};