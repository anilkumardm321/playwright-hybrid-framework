import { expect } from '@playwright/test';

class LoginPage {

     constructor(page){
        this.page = page;
        this.userEmail = page.locator('#userEmail');
        this.userPassword = page.locator('#userPassword');
        this.loginButton = page.locator('#login');
    }

    async navigateToLoginPage(){
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async enterEmail(email){
        await this.userEmail.fill(email);
    }

    async enterPassword(password){
        await this.userPassword.fill(password);
    }

    async clickLogin(){
        await this.loginButton.click();
    }   
    
    async login(email, password){
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLogin();
    }   

}

module.exports = LoginPage;