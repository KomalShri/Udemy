class LoginPage {

    constructor(page){
        this.page = page;
        this.username = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.loginBtn = page.locator('[value="Login"]');
    }

    async doLogin(email,password){
        await  this.username.fill(email);
        await this.password.fill(password)
        await this.loginBtn.click();
    }

    async goTo(){
        await this.page.goto("https://rahulshettyacademy.com/client")
    }
}

module.exports = {LoginPage};