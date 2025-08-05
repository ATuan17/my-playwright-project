import { Page } from '@playwright/test';

export class LoginPage {
    readonly page : Page;
    readonly userNameField = "//input[@type='email']";
    readonly passWordField = "//input[@type='password']";
    readonly nextButton = "//input[@value='Next']";
    readonly yesButton = "//input[@id='idSIButton9']";
    readonly signButton = "//input[@id='idSIButton9']";
    readonly homePageLink = "//mat-icon[@data-mat-icon-name='quantrihethong']";
    readonly footer = "//div[@class='text-white text-sm']";
  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://p2p-qa.appvity.com/app/eHome/home'); // hoặc URL đầy đủ
  }

  async enterUserName(username: string) {
    await this.page.locator(this.userNameField).fill(username);
  }
  async enterPassWord(password: string) {
    await this.page.waitForLoadState('networkidle');
    //await this.page.fill(this.passWordField, password);
    await this.page.locator(this.passWordField).fill(password);
  }
  async clickNextButton(){
    await this.page.locator(this.nextButton).click();  

  }

  async clickYesButton(){
    await this.page.locator(this.yesButton).click();  
  }

  async clickSignButton(){
    await this.page.locator(this.signButton).click();
  }

  Footer(){
   return this.page.locator(this.footer);
  }
  

}
